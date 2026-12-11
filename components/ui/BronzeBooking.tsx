'use client';

import { useEffect, useRef, useState } from 'react';

const bookingOrigin = 'https://metona.elvnverse.com';
const bookingPage = bookingOrigin + '/book/bronze-beauties-beauty-bar';

export function BronzeBooking({ phone, phoneLabel }: { phone: string; phoneLabel: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const loaded = useRef(0);
  const [height, setHeight] = useState(640);
  const [revision, retry] = useState(0);
  const [delayed, setDelayed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== bookingOrigin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.metona === 'booking-prep-open') {
        requestAnimationFrame(() => shell.current?.scrollIntoView({ block: 'start', behavior: 'instant' }));
        return;
      }
      if (event.data?.metona !== 'height') return;
      const next = event.data.height;
      if (typeof next !== 'number' || !Number.isFinite(next) || next < 1) return;
      setHeight(Math.max(200, Math.min(10000, Math.ceil(next))));
      setReady(true);
      setDelayed(false);
    };
    window.addEventListener('message', receive);
    const timer = window.setTimeout(() => setDelayed(true), 15000);
    return () => { window.removeEventListener('message', receive); window.clearTimeout(timer); };
  }, [revision]);

  const params = new URLSearchParams({ embed: '1', appearance: 'inline', theme: 'dark', accent: '#d9b26a', brand: 'bronze' });
  return (
    <div id="onsite-booking" ref={shell} className="mt-8 scroll-mt-24 border-y border-umber py-3">
      {!ready && <p className="muted px-2 py-3 text-sm" role="status">Loading Samantha’s booking calendar…</p>}
      {!ready && delayed && (
        <p className="muted px-2 py-2 text-sm">
          Booking taking longer than expected?{' '}
          <button type="button" className="link-underline text-champagne" onClick={() => { setDelayed(false); retry(v => v + 1); }}>Try again</button>
          {' '}or <a className="link-underline text-champagne" href={'tel:' + phone}>call {phoneLabel}</a>.
        </p>
      )}
      <iframe
        key={revision}
        ref={frame}
        title="Book an appointment with Samantha"
        src={bookingPage + '?' + params.toString()}
        referrerPolicy="strict-origin"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads"
        allow="payment *; clipboard-write *"
        onLoad={() => {
          loaded.current += 1;
          const top = shell.current?.getBoundingClientRect().top ?? 0;
          if (loaded.current > 1 && top < -260) shell.current?.scrollIntoView({ block: 'start' });
        }}
        style={{ height }}
        className="block w-full border-0 bg-transparent"
      />
      <p className="muted mt-2 px-2 text-xs">Booking powered by Metona. Card payments handled securely by Stripe.</p>
    </div>
  );
}
