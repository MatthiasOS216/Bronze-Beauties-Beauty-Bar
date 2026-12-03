'use client';

import type { AnchorHTMLAttributes, MouseEvent } from 'react';

/**
 * Opens a GlossGenius booking page in a small popup window (GlossGenius's own
 * "popup" button code). If the browser blocks popups, or on phones where popups
 * open as a tab, the plain link still opens the page in a new tab.
 */
export function BookingPopupLink({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const win = window.open(href, 'glossgenius_booking', 'width=600,height=400');
    if (win) {
      e.preventDefault();
      win.focus();
    }
  }
  return <a href={href} target="_blank" rel="noopener" onClick={handleClick} {...rest} />;
}
