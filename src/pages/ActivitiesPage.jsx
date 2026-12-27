import React, { useLayoutEffect, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { activities, activityCategories } from '../data/activities';

const ActivitiesPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [lightbox, setLightbox] = useState(null); // { activityId, index }

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredActivities =
        activeCategory === 'All'
            ? activities
            : activities.filter((a) => a.category === activeCategory);

    const activeLightboxActivity = lightbox
        ? activities.find((a) => a.id === lightbox.activityId)
        : null;
    const activePhotos = activeLightboxActivity?.photos ?? [];
    const activePhoto = lightbox && activePhotos[lightbox.index];

    const closeLightbox = useCallback(() => setLightbox(null), []);
    const nextPhoto = useCallback(() => {
        if (!activePhotos.length) return;
        setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % activePhotos.length } : null
        );
    }, [activePhotos.length]);
    const prevPhoto = useCallback(() => {
        if (!activePhotos.length) return;
        setLightbox((prev) =>
            prev
                ? { ...prev, index: (prev.index - 1 + activePhotos.length) % activePhotos.length }
                : null
        );
    }, [activePhotos.length]);

    useEffect(() => {
        if (!lightbox) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKey = (e) => {
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowRight') nextPhoto();
            else if (e.key === 'ArrowLeft') prevPhoto();
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [lightbox, closeLightbox, nextPhoto, prevPhoto]);

    const categoryCount = (cat) =>
        cat === 'All'
            ? activities.length
            : activities.filter((a) => a.category === cat).length;

    return (
        <div className="min-h-screen bg-[#020403] pt-28 md:pt-32 selection:bg-[#FFCC00] selection:text-black">
            <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-0 border-t border-white/10">
                {/* LEFT CONTENT */}
                <div className="lg:border-r border-white/10 px-6 md:px-14 lg:px-16 py-12 md:py-16">
                    {/* Hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mb-12 md:mb-16"
                    >
                        <span className="text-[#FFCC00] text-xs font-mono font-bold uppercase tracking-[0.25em] mb-4 block">
                            Kabinet Evolutix · Log &amp; Agenda
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-rajdhani font-bold text-white leading-[0.95] tracking-tight mb-6">
                            LATEST<br />
                            <span className="text-[#FFCC00]">ACTIVITIES</span>
                        </h1>
                        <p className="text-[#88998C] text-base md:text-lg max-w-2xl leading-relaxed">
                            Workshops, internal gatherings, recruitments, and milestones driving innovation at UKM Robotik ITK.
                        </p>
                    </motion.div>

                    {/* Mobile / Tablet Category Filter Tabs */}
                    <div className="flex lg:hidden flex-wrap gap-2 mb-10 pb-6 border-b border-white/10">
                        {activityCategories.map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-3.5 py-2 text-xs font-mono uppercase tracking-widest border transition-colors cursor-pointer ${
                                        isActive
                                            ? 'bg-[#FFCC00] text-black border-[#FFCC00] font-bold'
                                            : 'bg-transparent text-white/70 border-white/15 hover:border-[#FFCC00]/60 hover:text-white'
                                    }`}
                                >
                                    {cat} ({categoryCount(cat)})
                                </button>
                            );
                        })}
                    </div>

                    {/* Activities List */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                            className="flex flex-col gap-14 md:gap-20"
                        >
                            {filteredActivities.length === 0 ? (
                                <div className="border border-white/10 bg-[#080A08] p-12 md:p-16 text-center">
                                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#FFCC00] mb-3">
                                        {activeCategory}
                                    </p>
                                    <h3 className="text-2xl font-rajdhani font-bold text-white mb-2">
                                        Entries Coming Soon
                                    </h3>
                                    <p className="text-[#88998C] text-sm max-w-md mx-auto">
                                        No {activeCategory.toLowerCase()} records have been added yet for Kabinet Evolutix. Check back soon!
                                    </p>
                                </div>
                            ) : (
                                filteredActivities.map((act, index) => {
                                    const hasPhotos = act.photos && act.photos.length > 0;

                                    return (
                                        <motion.article
                                            key={act.id}
                                            initial={{ opacity: 0, y: 18 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
                                            className="group border border-white/10 bg-[#070907] hover:border-[#FFCC00]/40 transition-colors duration-300"
                                        >
                                            {/* Photo Gallery Area (if photos exist) */}
                                            {hasPhotos ? (
                                                <div className="p-3 md:p-4 pb-0">
                                                    <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-3">
                                                        {/* Main Cover */}
                                                        <button
                                                            type="button"
                                                            onClick={() => setLightbox({ activityId: act.id, index: 0 })}
                                                            className="relative aspect-[16/9] bg-[#0B0D0B] overflow-hidden border border-white/10 cursor-pointer group/img text-left"
                                                        >
                                                            <img
                                                                src={act.photos[0].src}
                                                                alt={act.photos[0].caption || act.title}
                                                                loading={index === 0 ? 'eager' : 'lazy'}
                                                                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
                                                            />
                                                            <div className="absolute top-3 left-3 bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-white backdrop-blur-sm">
                                                                {act.photos.length} Photos · Click to Zoom
                                                            </div>
                                                        </button>

                                                        {/* Secondary Thumbnails */}
                                                        {act.photos.length > 1 && (
                                                            <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
                                                                {act.photos.slice(1, 3).map((photo, pIdx) => (
                                                                    <button
                                                                        key={photo.src}
                                                                        type="button"
                                                                        onClick={() =>
                                                                            setLightbox({
                                                                                activityId: act.id,
                                                                                index: pIdx + 1,
                                                                            })
                                                                        }
                                                                        className="relative aspect-[16/9] md:aspect-auto md:flex-1 bg-[#0B0D0B] overflow-hidden border border-white/10 hover:border-[#FFCC00]/60 transition-colors cursor-pointer"
                                                                    >
                                                                        <img
                                                                            src={photo.src}
                                                                            alt={photo.caption || act.title}
                                                                            loading="lazy"
                                                                            className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-500"
                                                                        />
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : null}

                                            {/* Content Body */}
                                            <div className="p-6 md:p-8 lg:p-10">
                                                {/* Meta Row */}
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-widest mb-4">
                                                    <span className="text-[#FFCC00] font-bold">{act.date}</span>
                                                    <span className="text-white/20">•</span>
                                                    <span className="text-white/80">{act.category}</span>
                                                    <span className="text-white/20">•</span>
                                                    <span className="text-[#88998C]">{act.division}</span>
                                                    {act.location && (
                                                        <>
                                                            <span className="text-white/20">•</span>
                                                            <span className="text-[#88998C]">{act.location}</span>
                                                        </>
                                                    )}
                                                    {act.pendingPhotos && (
                                                        <span className="ml-auto border border-[#FFCC00]/30 bg-[#FFCC00]/10 text-[#FFCC00] px-2.5 py-0.5 text-[10px]">
                                                            Photos Coming Soon
                                                        </span>
                                                    )}
                                                </div>

                                                <h2 className="text-2xl md:text-4xl font-rajdhani font-bold text-white mb-4 group-hover:text-[#FFCC00] transition-colors leading-tight">
                                                    {act.title}
                                                </h2>

                                                <p className="text-white/65 text-sm md:text-base leading-relaxed max-w-3xl mb-6">
                                                    {act.description}
                                                </p>

                                                {/* Highlights & Links */}
                                                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                                                    <div className="flex flex-wrap gap-2">
                                                        {act.highlights?.map((item) => (
                                                            <span
                                                                key={item}
                                                                className="text-[11px] font-mono px-2.5 py-1 border border-white/10 bg-white/[0.03] text-white/75"
                                                            >
                                                                {item}
                                                            </span>
                                                        ))}
                                                    </div>

                                                    {act.igUrl && (
                                                        <a
                                                            href={act.igUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFCC00] hover:underline flex-shrink-0"
                                                        >
                                                            View on Instagram <span>→</span>
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.article>
                                    );
                                })
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* RIGHT SIDEBAR (Desktop) */}
                <aside className="hidden lg:block relative bg-[#050605]">
                    <div className="sticky top-28 p-10 xl:p-12 h-[calc(100vh-7rem)] flex flex-col justify-between overflow-y-auto">
                        <div>
                            <h3 className="text-white font-mono text-xs font-bold uppercase tracking-[0.2em] mb-5 border-b border-white/10 pb-3">
                                About This Log
                            </h3>
                            <p className="text-[#88998C] text-sm leading-relaxed mb-10">
                                A curated record of workshops, gatherings, recruitment drives, and achievements by UKM Robotik ITK — Kabinet Evolutix.
                            </p>

                            <h3 className="text-white font-mono text-xs font-bold uppercase tracking-[0.2em] mb-5 border-b border-white/10 pb-3">
                                Categories
                            </h3>
                            <ul className="space-y-1.5">
                                {activityCategories.map((cat) => {
                                    const isActive = activeCategory === cat;
                                    return (
                                        <li key={cat}>
                                            <button
                                                type="button"
                                                onClick={() => setActiveCategory(cat)}
                                                className={`w-full flex items-center justify-between px-3 py-2.5 text-sm transition-colors cursor-pointer ${
                                                    isActive
                                                        ? 'bg-[#FFCC00] text-black font-bold'
                                                        : 'text-[#88998C] hover:text-white hover:bg-white/5'
                                                }`}
                                            >
                                                <span>{cat}</span>
                                                <span
                                                    className={`text-xs font-mono ${
                                                        isActive ? 'text-black/70' : 'text-white/40'
                                                    }`}
                                                >
                                                    {categoryCount(cat)}
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="pt-8 border-t border-white/10">
                            <h3 className="text-white font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4">
                                Follow Updates
                            </h3>
                            <a
                                href="https://instagram.com/robotik.itk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full py-3.5 bg-[#FFCC00] text-black font-bold text-xs text-center uppercase tracking-widest hover:bg-white transition-colors"
                            >
                                @robotik.itk on Instagram
                            </a>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {activePhoto && activeLightboxActivity && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeLightbox}
                        className="fixed inset-0 z-[10000] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                    >
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close lightbox"
                            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 border border-white/20 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] flex items-center justify-center transition-colors z-10 cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {activePhotos.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        prevPhoto();
                                    }}
                                    aria-label="Previous photo"
                                    className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 border border-white/20 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] flex items-center justify-center transition-colors z-10 cursor-pointer"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        nextPhoto();
                                    }}
                                    aria-label="Next photo"
                                    className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 border border-white/20 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] flex items-center justify-center transition-colors z-10 cursor-pointer"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}

                        <motion.div
                            key={`${activeLightboxActivity.id}-${lightbox.index}`}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="flex flex-col items-center max-w-full max-h-full"
                        >
                            <img
                                src={activePhoto.src}
                                alt={activePhoto.caption || activeLightboxActivity.title}
                                className="max-h-[78vh] w-auto max-w-[90vw] object-contain border border-white/10 shadow-2xl"
                            />
                            <div className="mt-4 text-center max-w-xl px-4">
                                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#FFCC00] mb-1">
                                    {String(lightbox.index + 1).padStart(2, '0')} /{' '}
                                    {String(activePhotos.length).padStart(2, '0')} · {activeLightboxActivity.title}
                                </p>
                                {activePhoto.caption && (
                                    <p className="text-sm text-white/80">{activePhoto.caption}</p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ActivitiesPage;
