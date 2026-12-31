import {useCallback, useMemo, useRef, useState} from 'react';
import {HashRouter, Route, Routes} from 'react-router-dom';
import {CheckoutModal} from './components/CheckoutModal';
import {DishModal} from './components/DishModal';
import {FavoritesView} from './components/FavoritesView';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {MenuSection} from './components/MenuSection';
import {OrderDrawer} from './components/OrderDrawer';
import {OurStorySection} from './components/OurStorySection';
import {ReservationSection} from './components/ReservationSection';
import {Toast} from './components/Toast';
import {MENU_DISHES} from './data/menu';
import {useStore, type AddDishPayload} from './hooks/useStore';
import type {
  DietaryTag,
  MenuCategory,
  MenuDish,
  OrderReceipt,
  TableReservation,
} from './types/store';

function RestaurantApp() {
  const store = useStore();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [activeDietary, setActiveDietary] = useState<DietaryTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDish, setActiveDish] = useState<MenuDish | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const toggleDietary = useCallback((tag: DietaryTag) => {
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  }, []);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) {
        return false;
      }
      if (
        activeDietary.length > 0 &&
        !activeDietary.every((tag) => dish.dietaryTags.includes(tag))
      ) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        dish.name,
        dish.category,
        dish.description,
        dish.ingredients,
        dish.dietaryTags.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeDietary, searchQuery, selectedCategory]);

  const handleQuickAdd = useCallback(
    (dish: MenuDish) => {
      store.addDishToBag({dish});
      showToast(`Added ${dish.name} to your order`);
    },
    [showToast, store]
  );

  const handleAddCustomized = useCallback(
    (payload: AddDishPayload) => {
      store.addDishToBag(payload);
      showToast(`Added ${payload.dish.name} (${payload.portionLabel})`);
    },
    [showToast, store]
  );

  const handleToggleFavorite = useCallback(
    (dishId: string) => {
      const dish = MENU_DISHES.find((d) => d.id === dishId);
      const saved = store.favoriteIds.includes(dishId);
      store.toggleFavorite(dishId);
      if (dish) {
        showToast(
          saved ? `Removed ${dish.name} from favorites` : `Saved ${dish.name}`
        );
      }
    },
    [showToast, store]
  );

  const handleShowSpecials = useCallback(() => {
    setSelectedCategory('All');
    setActiveDietary(["Chef's Signature"]);
  }, []);

  const handleOrderConfirmed = useCallback(
    (receipt: OrderReceipt) => {
      store.clearBag();
      showToast(`Order ${receipt.orderNumber} sent to the kitchen`);
    },
    [showToast, store]
  );

  const handleReservationConfirmed = useCallback(
    (reservation: TableReservation) => {
      store.setLastReservation(reservation);
      showToast(`Table confirmed (${reservation.confirmationCode})`);
    },
    [showToast, store]
  );

  const homeElement = (
    <>
      <Hero
        fulfillmentMode={store.fulfillmentMode}
        onOrderClick={() =>
          document.getElementById('menu')?.scrollIntoView({behavior: 'smooth'})
        }
        onReserveClick={() =>
          document.getElementById('reserve')?.scrollIntoView({behavior: 'smooth'})
        }
      />
      <MenuSection
        dishes={filteredDishes}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        activeDietary={activeDietary}
        onToggleDietary={toggleDietary}
        onClearDietary={() => setActiveDietary([])}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery('')}
        favoriteIds={store.favoriteIds}
        onCustomize={setActiveDish}
        onQuickAdd={handleQuickAdd}
        onToggleFavorite={handleToggleFavorite}
      />
      <ReservationSection
        lastReservation={store.lastReservation}
        onConfirmReservation={handleReservationConfirmed}
      />
      <OurStorySection />
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        fulfillmentMode={store.fulfillmentMode}
        onFulfillmentChange={(mode) => {
          store.setFulfillmentMode(mode);
          showToast(
            mode === 'delivery'
              ? 'Switched to Delivery ordering'
              : 'Switched to Kitchen Pickup'
          );
        }}
        bagCount={store.bagCount}
        favoriteCount={store.favoriteIds.length}
        onOpenBag={() => setBagOpen(true)}
        onShowSpecials={handleShowSpecials}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={homeElement} />
          <Route
            path="/favorites"
            element={
              <FavoritesView
                dishes={store.favoriteDishes}
                favoriteIds={store.favoriteIds}
                onCustomize={setActiveDish}
                onQuickAdd={handleQuickAdd}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="*" element={homeElement} />
        </Routes>
      </main>

      <Footer />

      <DishModal
        dish={activeDish}
        isFavorite={activeDish ? store.favoriteIds.includes(activeDish.id) : false}
        onClose={() => setActiveDish(null)}
        onAddCustomized={handleAddCustomized}
        onToggleFavorite={handleToggleFavorite}
      />

      <OrderDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={store.items}
        fulfillmentMode={store.fulfillmentMode}
        onFulfillmentChange={store.setFulfillmentMode}
        subtotal={store.subtotal}
        discount={store.discount}
        activePromo={store.activePromo}
        packagingFee={store.packagingFee}
        deliveryFee={store.deliveryFee}
        tax={store.tax}
        total={store.total}
        freeDeliveryRemaining={store.freeDeliveryRemaining}
        freeDeliveryUnlocked={store.freeDeliveryUnlocked}
        freeDeliveryProgress={store.freeDeliveryProgress}
        onUpdateQuantity={store.updateItemQuantity}
        onRemoveItem={store.removeItem}
        onApplyPromo={store.applyPromoCode}
        onRemovePromo={store.removePromoCode}
        onCheckout={() => {
          setBagOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={store.items}
        fulfillmentMode={store.fulfillmentMode}
        subtotal={store.subtotal}
        discount={store.discount}
        activePromo={store.activePromo}
        packagingFee={store.packagingFee}
        deliveryFee={store.deliveryFee}
        tax={store.tax}
        total={store.total}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RestaurantApp />
    </HashRouter>
  );
}
