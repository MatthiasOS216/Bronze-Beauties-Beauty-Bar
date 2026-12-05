'use client';

import { useEffect, useRef } from 'react';
import { bookingNoticeEvent, showBookingNoticeOnEntry } from '@/content/booking-notice';

const SEEN_KEY = 'bb-booking-notice-seen';

/**
 * Samantha's booking update. Opens once per browser session on a guest's first page
 * view, and whenever one of Samantha's Book buttons is clicked.
 *
 * It renders nothing in the server HTML (the dialog is closed until JavaScript opens it),
 * so search engines index the page itself, and on phones it is a bottom sheet rather
 * than a full-screen interstitial. Escape, the close button or a tap outside dismiss it.
 */
export function BookingNotice({ phone }: { phone: { display: string; tel: string } }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const open = () => {
      if (!dialog.open) dialog.showModal();
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {}
    };
    window.addEventListener(bookingNoticeEvent, open);

    let seen = false;
    try {
      // The end-to-end tests set the localStorage flag so the notice doesn't cover other pages.
      seen = sessionStorage.getItem(SEEN_KEY) === '1' || localStorage.getItem(SEEN_KEY) === 'skip';
    } catch {}
    const timer = showBookingNoticeOnEntry && !seen ? window.setTimeout(open, 600) : undefined;

    return () => {
      window.removeEventListener(bookingNoticeEvent, open);
      window.clearTimeout(timer);
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-notice-title"
      className="booking-notice"
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="relative max-h-[inherit] overflow-y-auto p-7 sm:p-10">
        <button
          type="button"
          onClick={close}
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-2xl leading-none text-taupe-300 transition-colors hover:bg-umber hover:text-bone"
          aria-label="Close"
        >
          ×
        </button>

        <p className="eyebrow mb-3">A quick booking update</p>
        <h2 id="booking-notice-title" className="pr-8 font-display text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
          Booking with <em className="text-metal">Samantha</em> is getting an upgrade
        </h2>

        <p className="mt-5 text-[0.97rem] text-bone/90">
          Here to see one of our other artists? Their online booking is open and working as usual, so go right ahead.
        </p>

        <p className="muted mt-4 text-[0.97rem]">
          Samantha is moving to a new booking system that will make scheduling smoother and your visit even better.
          While we finish setting it up, her online booking is paused, and we’re sorry for the inconvenience. To book
          a spray tan, lashes, a facial or teeth whitening with Samantha, please call or text{' '}
          <a href={`tel:${phone.tel}`} className="link-underline whitespace-nowrap text-bone">
            {phone.display}
          </a>{' '}
          and we’ll get you on the schedule.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={`sms:${phone.tel}`}
            className="btn btn-primary min-h-12 flex-1"
            data-event="sms_click"
            data-cta-location="booking_notice"
          >
            Text Samantha
          </a>
          <a
            href={`tel:${phone.tel}`}
            className="btn btn-ghost min-h-12 flex-1"
            data-event="phone_click"
            data-cta-location="booking_notice"
          >
            Call {phone.display}
          </a>
        </div>

        <p className="mt-6 text-sm text-taupe-300">Thank you for your patience. We can’t wait to see you!</p>
      </div>
    </dialog>
  );
}

/** Opens the booking notice (used by Samantha's Book buttons). */
export function openBookingNotice() {
  window.dispatchEvent(new Event(bookingNoticeEvent));
}
