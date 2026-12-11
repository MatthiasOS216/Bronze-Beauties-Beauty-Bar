'use client';

import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { bookingNoticeHref } from '@/content/booking-notice';
import { openBookingNotice } from '@/components/site/BookingNotice';

/**
 * Opens a GlossGenius booking page in a small popup window (GlossGenius's own
 * "popup" button code). If the browser blocks popups, or on phones where popups
 * open as a tab, the plain link still opens the page in a new tab.
 *
 * Samantha's online booking is paused: her links point to bookingNoticeHref and open
 * the booking notice instead (or the /book page if JavaScript hasn't loaded).
 */
export function BookingPopupLink({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const paused = href === bookingNoticeHref;
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (paused) {
      e.preventDefault();
      openBookingNotice();
      return;
    }
    if (href.startsWith('/') && !href.startsWith('//')) return;
    const win = window.open(href, 'glossgenius_booking', 'width=600,height=400');
    if (win) {
      e.preventDefault();
      win.focus();
    }
  }
  if (paused || (href.startsWith('/') && !href.startsWith('//'))) return <a href={href} onClick={handleClick} {...rest} />;
  return <a href={href} target="_blank" rel="noopener" onClick={handleClick} {...rest} />;
}
