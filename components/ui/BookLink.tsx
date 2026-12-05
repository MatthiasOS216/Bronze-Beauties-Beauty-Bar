import type { ReactNode } from 'react';
import { getProvider, mainBookingUrl, providers } from '@/content/providers';
import { services } from '@/content/services';
import { ArrowRight } from './icons';
import { BookingPopupLink } from './BookingPopupLink';

/**
 * Where a Book button sends the client. Every button opens the artist’s booking page directly:
 * a named artist goes to her page, a service Samantha offers goes to Samantha, and a
 * service only another artist offers (nails, waxing) goes to that artist. Samantha’s online
 * booking is paused, so her buttons open the booking notice (see content/booking-notice.ts).
 */
export function bookingUrl(opts: { service?: string; artist?: string } = {}) {
  const service = opts.service ? services.find((s) => s.slug === opts.service) : undefined;
  const artist = opts.artist ? getProvider(opts.artist) : undefined;
  if (artist && (!service || service.providers.includes(artist.slug))) return artist.booking.url;
  if (service && !service.providers.includes(providers[0].slug)) {
    return getProvider(service.providers[0])?.booking.url ?? mainBookingUrl;
  }
  return mainBookingUrl;
}

/** The on-site artist picker at /book (still reachable directly). */
export function bookHref(opts: { service?: string; artist?: string } = {}) {
  const q = new URLSearchParams();
  if (opts.service) q.set('service', opts.service);
  if (opts.artist) q.set('artist', opts.artist);
  const s = q.toString();
  return s ? `/book?${s}` : '/book';
}

export function BookLink({
  service,
  artist,
  location,
  variant = 'primary',
  children = 'Book an appointment',
  className = '',
}: {
  service?: string;
  artist?: string;
  location: string;
  variant?: 'primary' | 'ghost' | 'dark';
  children?: ReactNode;
  className?: string;
}) {
  return (
    <BookingPopupLink
      href={bookingUrl({ service, artist })}
      className={`btn btn-${variant} ${className}`}
      data-event="book_cta_click"
      data-cta-location={location}
      data-service={service}
      data-provider={artist}
    >
      {children}
      <ArrowRight />
    </BookingPopupLink>
  );
}
