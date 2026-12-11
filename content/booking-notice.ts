// Samantha's online booking is paused while she moves to a new booking system.
// Kept in its own tiny module so client components can import it without the
// provider data and images.

/**
 * Link for a paused artist's Book buttons. With JavaScript it opens the booking notice;
 * without it, the /book page shows the same call-or-text message.
 */
export const bookingNoticeHref = '/book?artist=samantha-camel';

/** Window event that opens the booking notice. */
export const bookingNoticeEvent = 'bb:booking-notice';

/** Set to false to stop the notice from opening on a guest's first page view. */
export const showBookingNoticeOnEntry = false;
