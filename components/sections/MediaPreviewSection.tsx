import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function MediaPreviewSection() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[38fr_62fr] items-center gap-10 lg:gap-12">

          {/* ── Text block ── */}
          <div className="flex flex-col justify-center order-last lg:order-first">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#0876C9] mb-4">
              See our impact
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071A2B] leading-tight mb-5">
              A closer look at our work captured
            </h2>
            <p className="text-sm sm:text-base text-[#344054] leading-relaxed mb-8">
              Explore photographs and videos showcasing our commitment to education,
              compassionate care and community support. See the people, experiences and
              stories that bring our mission to life.
            </p>
            <div>
              <Link
                href="/media"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-[10px] bg-[#0876C9] text-white text-sm font-semibold hover:bg-[#0664AA] transition-colors whitespace-nowrap"
              >
                View Gallery
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* ── Gallery ── */}
          <div
            className="bg-[#F2F4F7] rounded-[20px] border-[6px] border-white
                       shadow-[0_8px_40px_rgba(16,24,40,0.12)] overflow-hidden p-2 order-first lg:order-last"
            style={{ aspectRatio: '4/3' }}
          >
            {/*
              ══ DESKTOP / TABLET (sm+): 6-image two-row masonry ══
              Row 1: [portrait][wide-landscape][portrait] — 55% height
              Row 2: [3 equal landscape] — 45% height
            */}
            <div className="hidden sm:block h-full">
              {/* Row 1 */}
              <div
                className="grid gap-2 mb-2"
                style={{ gridTemplateColumns: '1fr 1.5fr 1fr', height: '55%' }}
              >
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/school-visits/image_01.png"
                    alt="Supporting a student"
                    fill sizes="18vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 20%' }}
                    priority
                  />
                </div>
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/outreach/outreach_05.jpg"
                    alt="Community outreach"
                    fill sizes="27vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 30%' }}
                    priority
                  />
                </div>
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/school-visits/image_03.png"
                    alt="Learning together"
                    fill sizes="18vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 20%' }}
                    priority
                  />
                </div>
              </div>
              {/* Row 2 */}
              <div
                className="grid grid-cols-3 gap-2"
                style={{ height: 'calc(45% - 8px)' }}
              >
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/outreach/outreach_02.jpg"
                    alt="Outreach support"
                    fill sizes="18vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 40%' }}
                  />
                </div>
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/outreach/outreach_08.jpg"
                    alt="Community connection"
                    fill sizes="18vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 25%' }}
                  />
                </div>
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/outreach/outreach_12.jpg"
                    alt="Compassionate care"
                    fill sizes="18vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 25%' }}
                  />
                </div>
              </div>
            </div>

            {/*
              ══ MOBILE (< sm): 3-image asymmetric collage ══
              ┌───────────────┬────────────┐
              │               │     B      │  top-right portrait
              │  A (tall)     ├────────────┤
              │               │     C      │  bottom-right portrait
              └───────────────┴────────────┘
              Col-left 58% | Col-right 42%
            */}
            <div className="sm:hidden h-full">
              <div
                className="grid gap-2 h-full"
                style={{ gridTemplateColumns: '58% 1fr' }}
              >
                {/* A — large portrait, full height left */}
                <div className="relative overflow-hidden rounded-[11px]">
                  <Image
                    src="/Images/media/school-visits/image_01.png"
                    alt="Supporting a student"
                    fill sizes="58vw"
                    className="object-cover"
                    style={{ objectPosition: 'center 20%' }}
                    priority
                  />
                </div>

                {/* Right column: two stacked */}
                <div className="flex flex-col gap-2">
                  {/* B — top-right */}
                  <div className="relative overflow-hidden rounded-[11px]" style={{ flex: '1 1 0' }}>
                    <Image
                      src="/Images/media/outreach/outreach_05.jpg"
                      alt="Community outreach"
                      fill sizes="42vw"
                      className="object-cover"
                      style={{ objectPosition: 'center 30%' }}
                      priority
                    />
                  </div>
                  {/* C — bottom-right */}
                  <div className="relative overflow-hidden rounded-[11px]" style={{ flex: '1 1 0' }}>
                    <Image
                      src="/Images/media/school-visits/image_03.png"
                      alt="Learning together"
                      fill sizes="42vw"
                      className="object-cover"
                      style={{ objectPosition: 'center 20%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
