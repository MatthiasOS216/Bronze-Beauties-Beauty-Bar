import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { business } from '@/content/business';
import { lashWork, nailWork, photos } from '@/content/images';
import { reviews } from '@/content/reviews';
import { ServiceIndex } from '@/components/sections/ServiceIndex';
import { ArtistPlates, FinalCta, Gallery, ReviewBlock, SectionHeading, VisitStrip } from '@/components/sections/blocks';
import { BookLink } from '@/components/ui/BookLink';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: { absolute: 'Bronze Beauties Beauty Bar | Spray Tans, Lashes & Facials in Elyria, OH' },
  alternates: { canonical: '/' },
};

const work = [nailWork[0], lashWork[0], photos.sprayTanResults, nailWork[17], photos.facial, lashWork[2], nailWork[5], photos.teeth2];

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <section className="chapter-dark relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="container-x grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h1 className="font-display text-headline font-medium tracking-[-0.03em] md:text-[clamp(3rem,5.4vw,5.25rem)] md:leading-[1.02]">
              Organic spray tans and beauty services in <em className="text-metal pr-[0.06em]">Elyria</em>.
            </h1>
            <p className="muted mt-7 max-w-xl text-lg md:text-xl">
              Custom airbrush tans by Samantha, plus lashes, facials, Botox, waxing, nails and braids from five local specialists. By
              appointment only.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <BookLink location="hero">Book an appointment</BookLink>
              <Link href="/services" className="btn btn-ghost">
                Explore services
              </Link>
            </div>
            <p className="mt-12 text-sm text-taupe-300">
              {business.address.street} {business.address.city}, {business.address.region} ·{' '}
              <a href={`tel:${business.phone.tel}`} className="hover:text-champagne" data-event="phone_click" data-cta-location="hero">
                {business.phone.display}
              </a>
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
            <Image
              src={photos.sprayTanSalon.src}
              alt={photos.sprayTanSalon.alt}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="photo object-cover"
              placeholder="blur"
            />
          </div>
        </div>
      </section>

      {/* 2 · Signature services */}
      <section className="chapter-light section-y" aria-labelledby="services-heading">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow="What we do best"
              title={
                <span id="services-heading">
                  Signature services
                </span>
              }
              lede="Eight services, each led by a specialist. Choose a service to see the full menu, prices and who performs it."
            />
            <Link href="/services" className="link-underline inline-flex items-center gap-2 font-semibold">
              All services <ArrowRight />
            </Link>
          </div>
          <ServiceIndex />
        </div>
      </section>

      {/* 3 · Philosophy + Artists */}
      <section className="chapter-dark grain section-y relative overflow-hidden" aria-labelledby="artists-heading">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-12" data-reveal>
            <h2 className="font-display text-headline font-medium tracking-[-0.02em] md:col-span-5">
              Started in {business.founded} with one mobile airbrush
            </h2>
            <div className="muted max-w-2xl space-y-5 text-lg md:col-span-7">
              <p>
                Samantha began Bronze Beauties as a mobile spray-tan business, driving to clients across Lorain County. Today the studio on
                East Broad Street is home to five specialists, and every spray tan is still applied by hand.
              </p>
              <p>
                Each tan uses an organic-based solution and is matched to your skin tone and the depth you want, from a light warmth to a deep
                bronze. You get a natural color that never turns orange.
              </p>
            </div>
          </div>

          <div className="mt-28 mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              title={
                <span id="artists-heading">
                  Meet the artists
                </span>
              }
              lede="Every artist at Bronze Beauties is a specialist in her lane. Choose who you’d like to see, then book directly with her."
            />
          </div>
          <ArtistPlates />
        </div>
      </section>

      {/* 4 · The work */}
      <section className="chapter-light section-y" aria-labelledby="work-heading">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              title={
                <span id="work-heading">
                  Recent work from the studio
                </span>
              }
              lede="Every photo here is work from our studio: sets, lashes, tans and smiles."
            />
            <a
              href={business.social.instagram}
              className="link-underline inline-flex items-center gap-2 font-semibold"
              data-event="social_click"
              data-network="instagram"
            >
              More on Instagram <ArrowUpRight />
            </a>
          </div>
          <Gallery photos={work} label="Recent work from Bronze Beauties" />
        </div>
      </section>

      {/* 5 · Social proof */}
      <section className="chapter-dark grain section-y" aria-label="Client review">
        <div className="container-x">
          {reviews.map((r) => (
            <ReviewBlock key={r.author} review={r} />
          ))}
          <p className="mt-10 text-center">
            <a href={business.googleReviews} className="link-underline inline-flex items-center gap-2 text-sm" data-event="reviews_click">
              Read more reviews on Google <ArrowUpRight />
            </a>
          </p>
        </div>
      </section>

      {/* 6 · Spray tan guide teaser */}
      <section className="chapter-light section-y" aria-labelledby="guide-heading">
        <div className="container-x grid items-center gap-14 md:grid-cols-12">
          <div className="relative md:col-span-5" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={photos.sprayTanEditorial.src}
                alt={photos.sprayTanEditorial.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="photo object-cover"
                placeholder="blur"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading
              title={
                <span id="guide-heading">
                  Spray tan prep and aftercare
                </span>
              }
              lede="The difference between a good tan and a great one happens before and after your appointment."
            />
            <ol className="mt-10 grid gap-6" data-reveal>
              {[
                ['Before', 'Shower, shave and exfoliate at least 4 hours ahead. Arrive with clean, product-free skin.'],
                ['During', 'Wear loose, dark clothing and flip-flops. Your custom airbrush session takes just minutes.'],
                ['After', 'First rinse after 4 hours, within 24. Moisturize with an oil-free lotion, morning and night.'],
              ].map(([k, v]) => (
                <li key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-ink/15 pt-5">
                  <span className="font-display text-xl italic text-bronze-700">{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/organic-spray-tanning/prep-and-aftercare" className="btn btn-dark">
                Read the full guide <ArrowRight />
              </Link>
              <BookLink service="organic-spray-tanning" location="home_guide" variant="ghost">
                Book a spray tan
              </BookLink>
            </div>
          </div>
        </div>
      </section>

      <VisitStrip />
      <FinalCta service="organic-spray-tanning" title="Book your spray tan before the weekend" />
    </>
  );
}
