'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* ─── Types ──────────────────────────────────────────────────────────── */
type ImageItem = { src: string; alt: string };
type VideoItem = { src: string; poster?: string; alt: string };
type AnyItem   =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster?: string; alt: string };
type Category<T> = { id: string; label: string; description: string; items: T[] };

/* ─── Constants ──────────────────────────────────────────────────────── */
const PAGE_DESC = 'Moments captured through our work, preserving the memories and stories that matter.';

/* ─── Data ───────────────────────────────────────────────────────────── */
const IMAGE_CATEGORIES: Category<ImageItem>[] = [
  {
    id: 'kids-sponsoring',
    label: 'Kids Sponsoring',
    description: 'A glimpse into experiences of learning, care and support for the children we serve.',
    items: [
      ...Array.from({ length: 8 }, (_, i) => ({ src: `/Images/media/school-visits/image_${String(i+1).padStart(2,'0')}.png`, alt: `School visit ${i+1}` })),
      ...Array.from({ length: 4 }, (_, i) => ({ src: `/Images/media/school-visits/image_${String(i+9).padStart(2,'0')}.jpg`, alt: `School visit ${i+9}` })),
    ],
  },
  {
    id: 'outreach',
    label: 'Outreach',
    description: 'Moments of compassion, connection and practical support within our communities.',
    items: Array.from({ length: 24 }, (_, i) => ({ src: `/Images/media/outreach/outreach_${String(i+1).padStart(2,'0')}.jpg`, alt: `Outreach ${i+1}` })),
  },
];

const VIDEO_CATEGORIES: Category<VideoItem>[] = [
  {
    id: 'outreach-videos',
    label: 'Outreach',
    description: 'Moments of compassion, connection and practical support within our communities.',
    items: [
      { src: '/Videos/media/outreach/outreach_01.mp4', poster: '/Images/media/outreach/outreach_01.jpg', alt: 'Outreach video 1' },
      { src: '/Videos/media/outreach/outreach_02.mp4', poster: '/Images/media/outreach/outreach_02.jpg', alt: 'Outreach video 2' },
      { src: '/Videos/media/outreach/outreach_03.mp4', poster: '/Images/media/outreach/outreach_03.jpg', alt: 'Outreach video 3' },
    ],
  },
];

/* ─── Lightbox ───────────────────────────────────────────────────────── */
function Lightbox({
  items, index, onClose, onChange,
}: {
  items: AnyItem[]; index: number; onClose: () => void; onChange: (i: number) => void;
}) {
  const item = items[index];
  const videoRef = useRef<HTMLVideoElement>(null);

  /* Play video when it comes into view */
  useEffect(() => {
    if (item.type === 'video') {
      const v = videoRef.current;
      if (v) { v.load(); v.play().catch(() => {}); }
    }
  }, [index, item.type]);

  /* Keyboard nav + scroll lock */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     onClose();
      if (e.key === 'ArrowLeft')  onChange((index - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [index, items.length, onClose, onChange]);

  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  /* ── Single unified layout: full-screen warm off-white ── */
  return (
    <div
      className="fixed inset-0 z-[200] bg-[#F3EFE6] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
    >
      {/* ── Top bar: close button only ── */}
      <div className="flex items-center justify-end px-5 pt-5 pb-3 shrink-0">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="w-10 h-10 rounded-full bg-white border border-[#E4E7EC] shadow-sm flex items-center justify-center text-[#071A2B] hover:bg-[#F2F4F7] transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      {/* ── Centre: prev arrow · image · next arrow ── */}
      {/*
        Image area height = 100dvh minus top-bar (~68px) minus bottom (~36px).
        We use an explicit calc so the image container has a resolved pixel height
        that next/image fill can use — preventing the "tiny image in a tall box" bug.
      */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-5 px-2 sm:px-6 shrink-0"
        style={{ height: 'calc(100dvh - 104px)' }}
      >
        {/* Prev */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E4E7EC] shadow-sm flex items-center justify-center text-[#071A2B] hover:bg-[#F2F4F7] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>

        {/* Image — explicit pixel height so fill resolves correctly */}
        <div
          className="relative flex-1 min-w-0"
          style={{ height: 'calc(100dvh - 104px)' }}
        >
          {item.type === 'image' ? (
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width:640px) 90vw, 85vw"
              className="object-contain"
            />
          ) : (
            <video
              ref={videoRef}
              src={item.src}
              poster={(item as Extract<AnyItem, { type: 'video' }>).poster}
              controls
              playsInline
              preload="none"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }}
            />
          )}
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E4E7EC] shadow-sm flex items-center justify-center text-[#071A2B] hover:bg-[#F2F4F7] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6l6 6-6 6"/>
          </svg>
        </button>
      </div>

      {/* ── Bottom: counter ── */}
      <div className="shrink-0 flex items-center justify-center h-9">
        <span className="text-sm text-[#475467] tabular-nums font-medium">
          {index + 1} / {items.length}
        </span>
      </div>
    </div>
  );
}

/* ─── Cards ──────────────────────────────────────────────────────────── */
function ImageCard({ item, eager, onClick }: { item: ImageItem; eager?: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="bg-white rounded-[16px] border border-[#E4E7EC] overflow-hidden flex items-center justify-center p-6 cursor-pointer hover:shadow-md transition-shadow w-full"
      aria-label={`View ${item.alt}`}
    >
      <div className="relative w-full" style={{ aspectRatio: '3/4' }}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width:640px) 46vw,(max-width:1024px) 23vw,15vw"
          className="object-contain object-center" loading={eager ? 'eager' : 'lazy'} priority={eager} />
      </div>
    </button>
  );
}

function VideoCard({ item, onClick }: { item: VideoItem; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="bg-white rounded-[16px] border border-[#E4E7EC] overflow-hidden flex items-center justify-center p-6 cursor-pointer hover:shadow-md transition-shadow w-full"
      aria-label={`Play ${item.alt}`}
    >
      <div className="relative w-full" style={{ aspectRatio: '3/4' }}>
        {item.poster && <Image src={item.poster} alt={item.alt} fill sizes="23vw" className="object-contain object-center" loading="lazy" />}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#071A2B]/75 flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
    </button>
  );
}

/* ─── Category header ────────────────────────────────────────────────── */
function CategoryHeader({ label, description }: { label: string; description: string }) {
  return (
    <div className="mb-5">
      <div className="hidden sm:flex items-start justify-between gap-6">
        <h3 className="font-display font-bold text-base sm:text-lg text-[#071A2B] shrink-0">{label}</h3>
        <p className="text-xs text-[#667085] max-w-xs text-right leading-relaxed">{description}</p>
      </div>
      <div className="sm:hidden">
        <h3 className="font-display font-bold text-base text-[#071A2B] mb-1">{label}</h3>
        <p className="text-xs text-[#667085] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/* ─── Main ───────────────────────────────────────────────────────────── */
export function MediaGallery() {
  const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');
  const [lightbox, setLightbox] = useState<{ items: AnyItem[]; index: number } | null>(null);

  const allImageItems: AnyItem[] = IMAGE_CATEGORIES.flatMap((c) => c.items.map((it) => ({ type: 'image' as const, ...it })));
  const allVideoItems: AnyItem[] = VIDEO_CATEGORIES.flatMap((c) => c.items.map((it) => ({ type: 'video' as const, ...it })));

  const imageOffsets = IMAGE_CATEGORIES.reduce<number[]>((acc, _, i) =>
    [...acc, i === 0 ? 0 : acc[i-1] + IMAGE_CATEGORIES[i-1].items.length], []);
  const videoOffsets = VIDEO_CATEGORIES.reduce<number[]>((acc, _, i) =>
    [...acc, i === 0 ? 0 : acc[i-1] + VIDEO_CATEGORIES[i-1].items.length], []);

  const openLightbox = useCallback((items: AnyItem[], index: number) => setLightbox({ items, index }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightbox = useCallback((i: number) => setLightbox((prev) => prev ? { ...prev, index: i } : null), []);

  return (
    <section className="min-h-screen bg-[#F3EFE6] pb-28">
      {/* site-container: matches max-w-[1280px] + 24/40/48px side padding of other pages */}
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">

        {/* ── Page header — same padding & type scale as About/Our Work ── */}
        <div className="pt-32 sm:pt-40 pb-10 sm:pb-14">
          {/* Eyebrow */}
          <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#0876C9] mb-5">
            Media
          </p>
          {/* Title */}
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#071A2B] leading-tight mb-6">
            Our Impact in Visuals
          </h1>
          {/* Description — ~240px gives even 2-line wrap */}
          <p className="text-base text-[#344054] leading-relaxed max-w-[420px] mb-8">
            {PAGE_DESC}
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center bg-white border border-[#E4E7EC] rounded-full p-1 gap-1">
            {(['images', 'videos'] as const).map((tab) => (
              <button key={tab} type="button" onClick={() => setActiveTab(tab)}
                className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab ? 'bg-[#071A2B] text-white shadow-sm' : 'text-[#475467] hover:text-[#071A2B]'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* ── Categories ── */}
        {activeTab === 'images' ? (
          <div className="space-y-14 sm:space-y-20">
            {IMAGE_CATEGORIES.map((cat, catIdx) => (
              <div key={cat.id}>
                <CategoryHeader label={cat.label} description={cat.description} />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {cat.items.map((item, i) => (
                    <ImageCard key={item.src} item={item} eager={catIdx === 0 && i < 4}
                      onClick={() => openLightbox(allImageItems, imageOffsets[catIdx] + i)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-14 sm:space-y-20">
            {VIDEO_CATEGORIES.map((cat, catIdx) => (
              <div key={cat.id}>
                <CategoryHeader label={cat.label} description={cat.description} />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {cat.items.map((item, i) => (
                    <VideoCard key={item.src} item={item}
                      onClick={() => openLightbox(allVideoItems, videoOffsets[catIdx] + i)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox items={lightbox.items} index={lightbox.index} onClose={closeLightbox} onChange={changeLightbox} />
      )}
    </section>
  );
}
