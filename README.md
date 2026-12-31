# Saffron & Olive

A 100% static, responsive restaurant e-commerce and table reservation website built with React, Vite, TypeScript, Tailwind CSS, Lucide React, and `react-router-dom` (`HashRouter`) for effortless GitHub Pages hosting.

## Features

- **Single-File Brand Configuration**: Edit `src/config/brand.ts` to customize the restaurant name, tagline, contact details, opening hours, delivery thresholds, promo codes, and social links.
- **Structured Menu Data (`src/data/menu.ts`)**: All dishes, categories, dietary attributes, portion sizes, spice levels, paid add-ons, chef's specials, and diner reviews live in one typed module.
- **Persistent Order State (`localStorage`)**: Food order bag, saved favorite dishes, fulfillment mode (Delivery / Pickup), and reservation records persist locally in the browser with no backend required.
- **Complete Ordering & Dining Experience**:
  - Sticky glassmorphic header with live dish/ingredient search (`/`), Delivery vs. Pickup toggle, favorites route (`#/favorites`), and Order Bag drawer trigger.
  - Digital menu with instant category tabs (`All`, `Starters`, `Main Course`, `Wood-Fired & Grill`, `Artisanal Desserts`, `Beverages`) and multi-select dietary filters (`Vegetarian`, `Vegan`, `Gluten-Free`, `Chef's Signature`, `Spicy`).
  - Dish customization modal supporting portion sizes, spice levels, optional paid add-ons, and special kitchen instructions.
  - Slide-over Order Bag with quantity steppers, free-delivery progress bar, promo code redemption (`FEAST15`), automatic tax and packaging breakdown, and an itemized digital order receipt with an estimated arrival/pickup timer.
  - Interactive Table Reservation section with party size, date, available time slots, seating preference (`Indoor`, `Patio`, `Chef's Counter`), and instant booking confirmation card.

## Local Development

```bash
npm install
npm run dev
```

Type-check, build, and preview the static production bundle:

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. **Push your repository to GitHub** on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Saffron & Olive site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages with GitHub Actions**:
   - Open your GitHub repository → **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
3. **Automatic deployment**:
   - `.github/workflows/deploy.yml` builds `./dist` using Node 22 and relative asset paths (`base: './'` in `vite.config.ts`), disables Jekyll with `.nojekyll`, and deploys automatically on every push to `main` or `master`.
   - Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

### Fixing a Blank White Screen on GitHub Pages

If your GitHub Pages URL shows a blank white screen, verify these three settings:

1. **Set Pages Source to GitHub Actions (Most Common Cause):**
   - Go to **Repository → Settings → Pages → Build and deployment → Source**.
   - Select **GitHub Actions** (NOT *Deploy from a branch* — serving the raw repository root makes the browser request `/src/main.tsx`, which returns 404).
2. **Confirm the Actions Workflow Passed:**
   - Open the **Actions** tab and confirm **Deploy Saffron & Olive to GitHub Pages** has a green checkmark. If it has not run yet, click **Run workflow**.
3. **Hard Refresh After Deployment:**
   - Wait ~1 minute after the green checkmark and press `Ctrl+Shift+R` (`Cmd+Shift+R` on Mac) so your browser fetches the newly built `./assets/` bundle.

## Project Structure

```text
.github/workflows/deploy.yml   # Automated GitHub Pages CI/CD
index.html                     # Fonts & SEO metadata
vite.config.ts                 # Relative base path ('./') for subpath hosting
src/
  config/brand.ts              # Restaurant name, hours, address, promo codes
  data/menu.ts                 # Dishes, add-ons, portions, reviews & story data
  types/store.ts               # Shared TypeScript interfaces
  hooks/useStore.ts            # localStorage cart, favorites & reservation state
  components/
    BrandMark.tsx              # Olive-branch emblem + editorial wordmark
    Header.tsx                 # Sticky glassmorphic nav, search & Delivery/Pickup
    Hero.tsx                   # Split culinary hero with kitchen status
    DishImage.tsx              # Resilient image wrapper with styled fallback
    DishCard.tsx               # Appetizing card with dietary tags & quick add
    MenuSection.tsx            # Category tabs, dietary filters & full bistro ledger
    DishModal.tsx              # Customization modal (size, spice, add-ons, notes)
    OrderDrawer.tsx            # Slide-over order bag, promo & fee breakdown
    CheckoutModal.tsx          # Static checkout & itemized receipt with ETA timer
    ReservationSection.tsx     # Interactive table booking form & confirmation
    OurStorySection.tsx        # Kitchen philosophy & guest reviews
    FavoritesView.tsx          # Dedicated #/favorites route view
    Footer.tsx                 # Hours, address, newsletter & social links
    Toast.tsx                  # Subtle action confirmation toast
```
