import {type FormEvent, useState} from 'react';
import {Calendar, CheckCircle2, Clock, Users} from 'lucide-react';
import {RESTAURANT_CONFIG} from '../config/brand';
import {RESERVATION_TIME_SLOTS} from '../data/menu';
import type {SeatingPreference, TableReservation} from '../types/store';

interface ReservationSectionProps {
  lastReservation: TableReservation | null;
  onConfirmReservation: (reservation: TableReservation) => void;
}

const SEATING_OPTIONS: Array<{value: SeatingPreference; desc: string}> = [
  {value: 'Indoor', desc: 'Candlelit linen dining room'},
  {value: 'Patio', desc: 'Heated olive-tree courtyard'},
  {value: "Chef's Counter", desc: 'Seats facing the wood hearth'},
];

function getTomorrowIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function ReservationSection({
  lastReservation,
  onConfirmReservation,
}: ReservationSectionProps) {
  const [partySize, setPartySize] = useState(2);
  const [date, setDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState(RESERVATION_TIME_SLOTS[3]);
  const [seating, setSeating] = useState<SeatingPreference>('Patio');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [activeConfirmation, setActiveConfirmation] = useState<TableReservation | null>(
    null
  );

  const displayedBooking = activeConfirmation ?? lastReservation;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!guestName.trim() || !guestPhone.trim() || !guestEmail.trim()) {
      setError('Please complete your name, phone number, and email.');
      return;
    }
    if (!guestEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!date) {
      setError('Please choose a preferred dining date.');
      return;
    }

    const code = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
    const reservation: TableReservation = {
      confirmationCode: code,
      partySize,
      date,
      timeSlot,
      seating,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim(),
      specialNotes: specialNotes.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setError(null);
    setActiveConfirmation(reservation);
    onConfirmReservation(reservation);
  };

  return (
    <section
      id="reserve"
      className="scroll-mt-20 border-t border-[#E7E5E4] bg-[#F4EFE6]/75 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 px-5 sm:px-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2410C]">
              Table Reservations
            </p>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.08] text-[#1C1917] text-balance">
              Reserve an evening beside the fire.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#57534E]">
              We hold tables across our candlelit dining room, heated courtyard patio,
              and six-seat olive-wood hearth counter. Walk-ins are welcomed nightly at
              the bar.
            </p>
          </div>

          <div className="divide-y divide-[#D6D3D1] border-y border-[#D6D3D1] text-[13.5px]">
            {RESTAURANT_CONFIG.hours.map((row) => (
              <div key={row.days} className="flex justify-between py-2.5">
                <span className="font-medium text-[#1C1917]">{row.days}</span>
                <span className="tabular-nums text-[#57534E]">{row.time}</span>
              </div>
            ))}
          </div>

          <div className="text-[13.5px] text-[#57534E] space-y-1">
            <p className="font-medium text-[#1C1917]">
              {RESTAURANT_CONFIG.address.street}, {RESTAURANT_CONFIG.address.cityLine}
            </p>
            <p className="tabular-nums">{RESTAURANT_CONFIG.phone}</p>
          </div>

          {displayedBooking && (
            <div className="rounded-lg border border-[#3F6212]/30 bg-white p-5 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#3F6212] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#3F6212]">
                    {activeConfirmation ? 'Reservation Confirmed' : 'Saved Reservation'}
                  </p>
                  <h3 className="mt-0.5 font-serif text-[22px] font-medium text-[#1C1917]">
                    {displayedBooking.guestName} · Table for {displayedBooking.partySize}
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[12.5px] text-[#57534E] border-t border-[#E7E5E4] pt-3">
                <span className="tabular-nums">
                  <strong className="text-[#1C1917]">Date:</strong> {displayedBooking.date}
                </span>
                <span className="tabular-nums">
                  <strong className="text-[#1C1917]">Time:</strong> {displayedBooking.timeSlot}
                </span>
                <span>
                  <strong className="text-[#1C1917]">Seating:</strong> {displayedBooking.seating}
                </span>
                <span className="tabular-nums">
                  <strong className="text-[#1C1917]">Ref:</strong>{' '}
                  {displayedBooking.confirmationCode}
                </span>
              </div>
              {displayedBooking.specialNotes && (
                <p className="text-[12px] italic text-[#6B6560]">
                  Note: “{displayedBooking.specialNotes}”
                </p>
              )}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-lg border border-[#E7E5E4] bg-[#FBF9F5] p-6 sm:p-8 shadow-sm space-y-6"
        >
          {error && (
            <div
              role="alert"
              className="rounded-md border border-[#C2410C]/30 bg-[#C2410C]/8 px-3.5 py-2.5 text-[13px] text-[#9A3412]"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1C1917]">
                <Users className="w-3.5 h-3.5 text-[#3F6212]" aria-hidden="true" />
                Party Size
              </span>
              <select
                value={partySize}
                onChange={(event) => setPartySize(Number(event.target.value))}
                className="mt-2 h-11 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] focus:border-[#3F6212] focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1C1917]">
                <Calendar className="w-3.5 h-3.5 text-[#3F6212]" aria-hidden="true" />
                Date
              </span>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-2 h-11 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] focus:border-[#3F6212] focus:outline-none tabular-nums"
              />
            </label>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1C1917]">
              <Clock className="w-3.5 h-3.5 text-[#3F6212]" aria-hidden="true" />
              Select Time Slot
            </span>
            <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-5 gap-2">
              {RESERVATION_TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTimeSlot(slot)}
                    className={`h-9 rounded-md border text-[12.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'border-[#3F6212] bg-[#3F6212] text-[#FBF9F5]'
                        : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#3F6212]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-[12.5px] font-semibold text-[#1C1917]">
              Seating Preference
            </span>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SEATING_OPTIONS.map((option) => {
                const active = seating === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSeating(option.value)}
                    className={`rounded-md border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C2410C] bg-[#C2410C]/8'
                        : 'border-[#E7E5E4] bg-white hover:border-[#A8A29E]'
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-[#1C1917]">
                      {option.value}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#6B6560]">{option.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E7E5E4] pt-5">
            <label className="block sm:col-span-2">
              <span className="text-[12px] font-medium text-[#1C1917]">Guest Name</span>
              <input
                type="text"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder="Julian Brooks"
                className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-[12px] font-medium text-[#1C1917]">Phone</span>
              <input
                type="tel"
                value={guestPhone}
                onChange={(event) => setGuestPhone(event.target.value)}
                placeholder="(415) 555-0182"
                className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none tabular-nums"
              />
            </label>

            <label className="block">
              <span className="text-[12px] font-medium text-[#1C1917]">Email</span>
              <input
                type="email"
                value={guestEmail}
                onChange={(event) => setGuestEmail(event.target.value)}
                placeholder="julian@example.com"
                className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-[12px] font-medium text-[#1C1917]">
                Occasion or Dietary Notes (Optional)
              </span>
              <input
                type="text"
                value={specialNotes}
                onChange={(event) => setSpecialNotes(event.target.value)}
                placeholder="Anniversary, nut allergy, high chair..."
                className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
              />
            </label>
          </div>

          <button
            type="submit"
            className="h-12 w-full rounded-md bg-[#C2410C] px-6 text-[14px] font-medium text-[#FBF9F5] hover:bg-[#9A3412] transition-colors cursor-pointer"
          >
            Confirm Table Reservation
          </button>
        </form>
      </div>
    </section>
  );
}
