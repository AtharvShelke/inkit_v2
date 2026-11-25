"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Images,
  LayoutGrid,
  MapPin,
  X,
} from "lucide-react";
import type { EventItem } from "@/lib/cms";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface GalleryClientProps {
  events: EventItem[];
}

type ViewMode = "albums" | "photos";

function getEventYear(dateStr: string): string {
  const match = dateStr.match(/\b(20\d{2})\b/);
  return match ? match[1] : "Archive";
}

function getEventPhotos(ev: EventItem): string[] {
  const list =
    ev.galleryImages && ev.galleryImages.length > 0
      ? ev.galleryImages
      : ev.thumbnailImage
        ? [ev.thumbnailImage]
        : [];
  return Array.from(new Set(list));
}

export function GalleryClient({ events }: GalleryClientProps) {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("albums");
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const reducedMotion = useReducedMotionPref();

  const years = useMemo(() => {
    const set = new Set<string>();
    for (const ev of events) set.add(getEventYear(ev.date));
    return ["All", ...Array.from(set).sort((a, b) => b.localeCompare(a))];
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (selectedYear === "All") return events;
    return events.filter((ev) => getEventYear(ev.date) === selectedYear);
  }, [events, selectedYear]);

  const allFlatPhotos = useMemo(() => {
    const items: { src: string; event: EventItem; indexInEvent: number }[] = [];
    for (const ev of filteredEvents) {
      const photos = getEventPhotos(ev);
      photos.forEach((src, indexInEvent) => {
        items.push({ src, event: ev, indexInEvent });
      });
    }
    return items;
  }, [filteredEvents]);

  const activePhotos = useMemo(
    () => (activeEvent ? getEventPhotos(activeEvent) : []),
    [activeEvent]
  );

  const openAlbum = (ev: EventItem, startIdx = 0) => {
    setActiveEvent(ev);
    setPhotoIndex(startIdx);
  };

  const closeAlbum = useCallback(() => {
    setActiveEvent(null);
    setPhotoIndex(0);
  }, []);

  const nextPhoto = useCallback(() => {
    if (activePhotos.length <= 1) return;
    setPhotoIndex((i) => (i + 1) % activePhotos.length);
  }, [activePhotos.length]);

  const prevPhoto = useCallback(() => {
    if (activePhotos.length <= 1) return;
    setPhotoIndex((i) => (i - 1 + activePhotos.length) % activePhotos.length);
  }, [activePhotos.length]);

  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAlbum();
      else if (e.key === "ArrowRight") nextPhoto();
      else if (e.key === "ArrowLeft") prevPhoto();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEvent, closeAlbum, nextPhoto, prevPhoto]);

  const featuredAlbum =
    selectedYear === "All" && viewMode === "albums" ? filteredEvents[0] : null;
  const gridAlbums = featuredAlbum ? filteredEvents.slice(1) : filteredEvents;

  return (
    <section className="pb-28 sm:pb-36">
      {/* Apple Photos Frosted Control Bar */}
      <div className="sticky top-[74px] z-30 border-y border-white/[0.06] bg-[#030508]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-3.5 sm:px-10 lg:px-12">
          {/* Year Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter gallery by year"
            className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.035] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {years.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(year)}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    active ? "text-white" : "text-[#8C9FB5] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-year-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : MOTION_TOKENS.ease.appleSpring
                      }
                      className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_8px_rgba(0,0,0,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{year}</span>
                </button>
              );
            })}
          </div>

          {/* Right: View Switcher (Albums / All Photos) */}
          <div className="flex items-center gap-3">
            <span className="hidden text-[13px] font-medium text-[#7C91A8] tabular-nums md:inline">
              {viewMode === "albums"
                ? `${filteredEvents.length} albums`
                : `${allFlatPhotos.length} photos`}
            </span>

            <div
              role="group"
              aria-label="Gallery view mode"
              className="flex items-center rounded-full border border-white/[0.08] bg-white/[0.035] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode("albums")}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12.5px] font-medium transition-colors ${
                  viewMode === "albums"
                    ? "text-white"
                    : "text-[#8C9FB5] hover:text-white"
                }`}
              >
                {viewMode === "albums" && (
                  <motion.span
                    layoutId="gallery-view-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : MOTION_TOKENS.ease.appleSpring
                    }
                    className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                  />
                )}
                <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Albums</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("photos")}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12.5px] font-medium transition-colors ${
                  viewMode === "photos"
                    ? "text-white"
                    : "text-[#8C9FB5] hover:text-white"
                }`}
              >
                {viewMode === "photos" && (
                  <motion.span
                    layoutId="gallery-view-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : MOTION_TOKENS.ease.appleSpring
                    }
                    className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                  />
                )}
                <Grid2x2 className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">All Photos</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Gallery Stage */}
      <div className="mx-auto mt-14 max-w-[1280px] px-6 sm:mt-16 sm:px-10 lg:px-12">
        <AnimatePresence mode="wait">
          {viewMode === "albums" ? (
            <motion.div
              key={`albums-${selectedYear}`}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.smooth }}
              className="space-y-8"
            >
              {/* Featured Latest Album */}
              {featuredAlbum && (
                <button
                  type="button"
                  onClick={() => openAlbum(featuredAlbum)}
                  data-cursor="VIEW"
                  className="group grid w-full overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.02] text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_56px_-28px_rgba(0,0,0,0.88)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18] lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B12] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]">
                    {(featuredAlbum.thumbnailImage ||
                      getEventPhotos(featuredAlbum)[0]) && (
                      <Image
                        src={
                          featuredAlbum.thumbnailImage ||
                          getEventPhotos(featuredAlbum)[0]
                        }
                        alt={featuredAlbum.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                        priority
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#05080F]/40" />
                  </div>

                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-sky-300/90">
                        <Images className="h-3.5 w-3.5" />
                        Featured Milestone ·{" "}
                        {getEventPhotos(featuredAlbum).length} photos
                      </span>

                      <h2 className="mt-3 text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-white sm:text-3xl">
                        {featuredAlbum.title}
                      </h2>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#8A9FB5]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 opacity-75" />
                          {featuredAlbum.date}
                        </span>
                        {featuredAlbum.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 opacity-75" />
                            {featuredAlbum.location}
                          </span>
                        )}
                      </div>

                      {featuredAlbum.shortDescription && (
                        <p className="mt-4 line-clamp-3 text-[14.5px] leading-[1.6] text-[#9DB0C4]">
                          {featuredAlbum.shortDescription}
                        </p>
                      )}

                      {/* Mini Thumbnail Preview Strip */}
                      {getEventPhotos(featuredAlbum).length > 1 && (
                        <div className="mt-6 flex items-center gap-2">
                          {getEventPhotos(featuredAlbum)
                            .slice(0, 4)
                            .map((src) => (
                              <div
                                key={src}
                                className="relative h-12 w-16 overflow-hidden rounded-xl border border-white/10"
                              >
                                <Image
                                  src={src}
                                  alt=""
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                            ))}
                        </div>
                      )}
                    </div>

                    <span className="mt-8 inline-flex items-center gap-0.5 text-[13.5px] font-medium text-sky-300 group-hover:text-sky-200">
                      <span>Open album</span>
                      <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              )}

              {/* Album Cards Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridAlbums.map((ev) => {
                  const photos = getEventPhotos(ev);
                  const cover = ev.thumbnailImage || photos[0];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => openAlbum(ev)}
                      data-cursor="VIEW"
                      className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-gradient-to-b from-white/[0.055] to-white/[0.02] text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_-28px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/[0.18] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_60px_-24px_rgba(0,0,0,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#070B12]">
                        {cover && (
                          <Image
                            src={cover}
                            alt={ev.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100"
                          />
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/85 via-transparent to-transparent" />

                        <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#04070D]/75 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md tabular-nums">
                          <Images className="h-3 w-3 text-sky-300" />
                          {photos.length}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium text-[#8A9FB5]">
                            <span>{ev.date}</span>
                            {ev.location && <span>· {ev.location}</span>}
                          </div>

                          <h2 className="mt-2 text-[19px] font-medium leading-[1.3] tracking-[-0.015em] text-white transition-colors group-hover:text-sky-100">
                            {ev.title}
                          </h2>

                          {ev.shortDescription && (
                            <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#97ABC0]">
                              {ev.shortDescription}
                            </p>
                          )}
                        </div>

                        <span className="mt-5 inline-flex items-center gap-0.5 text-[13px] font-medium text-sky-300 transition-colors group-hover:text-sky-200">
                          <span>View album</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`photos-${selectedYear}`}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.smooth }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
            >
              {allFlatPhotos.map((item) => (
                <button
                  key={`${item.event.id}-${item.src}`}
                  type="button"
                  onClick={() => openAlbum(item.event, item.indexInEvent)}
                  data-cursor="ZOOM"
                  className="group relative aspect-[4/3] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#070B12] text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.22]"
                >
                  <Image
                    src={item.src}
                    alt={item.event.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030508]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-3 bottom-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="truncate text-[12px] font-medium text-white">
                      {item.event.title}
                    </p>
                    <p className="text-[10.5px] text-[#9EB0C4]">
                      {item.event.date}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Apple-style Photo Lightbox */}
      <AnimatePresence>
        {activeEvent && activePhotos.length > 0 && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeEvent.title}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030508]/94 p-4 backdrop-blur-2xl sm:p-8"
            onClick={closeAlbum}
          >
            <div
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="text-[12px] font-medium text-[#8C9FB5]">
                  {activeEvent.date}
                  {activeEvent.location ? ` · ${activeEvent.location}` : ""}
                </p>
                <h3 className="mt-0.5 text-lg font-medium tracking-[-0.015em] text-white sm:text-xl">
                  {activeEvent.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[13px] font-medium text-[#9DB0C4] tabular-nums">
                  {photoIndex + 1} / {activePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={closeAlbum}
                  aria-label="Close gallery"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.14]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-full max-h-[68vh] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#060A12]">
                <Image
                  src={activePhotos[photoIndex]}
                  alt={`${activeEvent.title} — photo ${photoIndex + 1}`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  className="object-contain"
                  priority
                />
              </div>

              {activePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#05080F]/75 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#05080F]/75 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {activePhotos.length > 1 && (
              <div
                className="mx-auto flex max-w-4xl items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {activePhotos.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition-all ${
                      idx === photoIndex
                        ? "border-sky-300 opacity-100 ring-2 ring-sky-400/40"
                        : "border-white/10 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
