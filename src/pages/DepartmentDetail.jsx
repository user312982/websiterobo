import React, { useLayoutEffect, useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { depts } from "../data/departments";
import PageTransition from "../components/PageTransition";

const groupMembers = (members = []) => {
  const groups = [];
  const map = new Map();
  members.forEach((member) => {
    const key = member.role;
    if (!map.has(key)) {
      const group = { role: key, items: [] };
      map.set(key, group);
      groups.push(group);
    }
    map.get(key).items.push(member.name);
  });
  return groups;
};

const DepartmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const deptIndex = depts.findIndex((d) => d.id === id);
  const dept = depts[deptIndex];

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showRoster, setShowRoster] = useState(false);

  const slides = dept?.slides ?? [];
  const memberGroups = groupMembers(dept?.members ?? []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIndex(null);
    setShowRoster(false);
  }, [id]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextSlide = useCallback(() => {
    if (!slides.length) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % slides.length));
  }, [slides.length]);
  const prevSlide = useCallback(() => {
    if (!slides.length) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + slides.length) % slides.length
    );
  }, [slides.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") nextSlide();
      else if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, closeLightbox, nextSlide, prevSlide]);

  if (!dept) {
    return (
      <div className="min-h-screen bg-[#020403] flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Department Not Found</h2>
          <Link to="/departments" className="text-[#FFCC00] underline">
            Back to Departments
          </Link>
        </div>
      </div>
    );
  }

  const prevDept = deptIndex > 0 ? depts[deptIndex - 1] : null;
  const nextDept = deptIndex < depts.length - 1 ? depts[deptIndex + 1] : null;
  const activeSlide = lightboxIndex !== null ? slides[lightboxIndex] : null;

  return (
    <PageTransition color={dept.themeColor}>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 4px;
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a;
          border-radius: 10px;
          margin: 0 24px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #FFCC00, #FFD633);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #FFD633, #FFE066);
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #FFCC00 #0a0a0a;
        }
      `}</style>

      <section className="min-h-screen bg-[#050806]">
        <div className="flex flex-col md:flex-row min-h-screen">
          {/* Left Info Panel */}
          <div className="w-full pt-28 pb-8 md:pt-32 md:pb-12 md:w-[380px] lg:w-[460px] flex-shrink-0 px-6 md:px-12 lg:px-14 flex flex-col justify-center md:border-r border-white/10 bg-[#050806] z-20 relative md:shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              onClick={() => navigate("/departments")}
              className="group flex items-center gap-2 text-xs font-bold text-white/80 hover:text-[#FFCC00] transition-colors uppercase tracking-widest mb-6 md:mb-8 w-fit cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Back to Departments</span>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-[#FFCC00] font-mono text-sm">/{dept.id}</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 border border-white/10 px-2.5 py-1">
                {dept.cabinet || "Kabinet Evolutix"}
              </span>
            </motion.div>

            {/* Icon + Title */}
            <motion.div
              className="flex items-center gap-3.5 mb-5 md:mb-6 min-w-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              {dept.icon && (
                <img
                  src={dept.icon}
                  alt={`${dept.name} icon`}
                  className="w-9 h-9 md:w-11 md:h-11 object-contain flex-shrink-0 opacity-90"
                />
              )}
              <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-rajdhani font-bold text-white leading-[1.02] tracking-tight break-words min-w-0">
                {dept.name}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <p className="text-[#88998C] text-sm md:text-base leading-relaxed mb-6">
                {dept.desc}
              </p>

              {/* Compact Stats & Roster Toggle */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-xs font-mono">
                <span className="text-white/70">
                  <strong className="text-white">{dept.stats.members}</strong> Members
                </span>
                <span className="text-white/20">•</span>
                <span className="text-white/70">
                  <strong className="text-white">{slides.length}</strong> Slides
                </span>
                <span className="text-white/20">•</span>
                <button
                  onClick={() => setShowRoster((prev) => !prev)}
                  className="text-[#FFCC00] hover:underline uppercase tracking-widest cursor-pointer"
                >
                  {showRoster ? "Hide Roster" : "View Roster"}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showRoster && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden mb-6"
                  >
                    <div className="border border-white/10 bg-white/[0.02] p-4 max-h-56 overflow-y-auto custom-scrollbar space-y-3">
                      {memberGroups.map((group) => (
                        <div key={group.role}>
                          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FFCC00] mb-1">
                            {group.role}
                          </p>
                          <ul className="space-y-0.5 text-sm text-white/85">
                            {group.items.map((name) => (
                              <li key={name}>{name}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-3 text-[11px] font-mono text-white/50 uppercase tracking-widest">
                <div className="h-[1px] w-10 bg-[#FFCC00]" />
                <span className="hidden md:inline">Scroll & Click Photo to Zoom</span>
                <span className="md:hidden">Swipe & Tap Photo to Zoom</span>
              </div>
            </motion.div>
          </div>

          {/* Right Horizontal Scroll Panel — Clean 4:5 Organogram Slides */}
          <div className="flex-1 relative overflow-x-auto bg-[#020403] flex items-center py-8 md:py-16 md:pt-24 custom-scrollbar">
            <div className="flex gap-6 md:gap-10 px-6 md:px-14 items-center">
              {slides.map((slide, index) => (
                <motion.button
                  key={`${dept.id}-slide-${index}`}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative flex-shrink-0 text-left focus:outline-none cursor-pointer"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.9 + index * 0.08,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                >
                  {/* Clean Header Outside Image (zero overlap with built-in IG typography) */}
                  <div className="flex items-center justify-between gap-3 mb-2.5 px-0.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[11px] font-mono text-[#FFCC00]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-widest text-white/80 group-hover:text-white transition-colors truncate">
                        {slide.label}
                      </span>
                    </div>
                    {slide.isHead ? (
                      <span className="bg-[#FFCC00] text-black text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest flex-shrink-0">
                        {slide.tag}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 flex-shrink-0">
                        {slide.tag}
                      </span>
                    )}
                  </div>

                  {/* 4:5 Portrait Slide Frame */}
                  <div className="relative w-[78vw] max-w-[360px] sm:w-[320px] md:w-[350px] lg:w-[390px] xl:w-[410px] aspect-[4/5] bg-[#0B0D0B] border border-white/10 group-hover:border-[#FFCC00]/70 overflow-hidden shadow-2xl transition-all duration-300 group-hover:-translate-y-1">
                    <img
                      src={slide.image}
                      alt={`${dept.name} — ${slide.label}${slide.names?.length ? `: ${slide.names.join(", ")}` : ""}`}
                      loading={index < 2 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Subtle Hover Zoom Indicator */}
                    <div className="absolute top-3 right-3 w-8 h-8 bg-black/70 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zM11 8v6M8 11h6"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Department Footer */}
      <div className="py-12 md:py-16 px-6 md:px-16 bg-[#050806] border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {prevDept ? (
            <Link
              to={`/department/${prevDept.id}`}
              className="group flex items-center gap-3 text-left"
            >
              <span className="text-white/40 group-hover:text-[#FFCC00] transition-colors">
                ←
              </span>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                  Previous Unit
                </p>
                <p className="text-white group-hover:text-[#FFCC00] transition-colors font-rajdhani font-bold text-xl">
                  /{prevDept.id} {prevDept.name}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs font-mono uppercase tracking-widest text-[#FFCC00] hover:underline cursor-pointer"
          >
            Back to Top
          </button>

          {nextDept ? (
            <Link
              to={`/department/${nextDept.id}`}
              className="group flex items-center gap-3 text-right"
            >
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">
                  Next Unit
                </p>
                <p className="text-white group-hover:text-[#FFCC00] transition-colors font-rajdhani font-bold text-xl">
                  /{nextDept.id} {nextDept.name}
                </p>
              </div>
              <span className="text-white/40 group-hover:text-[#FFCC00] transition-colors">
                →
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[10000] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close Button */}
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

            {/* Prev Button */}
            {slides.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                aria-label="Previous slide"
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 border border-white/20 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] flex items-center justify-center transition-colors z-10 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Next Button */}
            {slides.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                aria-label="Next slide"
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-black/60 border border-white/20 text-white hover:border-[#FFCC00] hover:text-[#FFCC00] flex items-center justify-center transition-colors z-10 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            {/* Slide Content */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-full max-h-full"
            >
              <img
                src={activeSlide.image}
                alt={`${dept.name} — ${activeSlide.label}`}
                className="max-h-[78vh] w-auto max-w-[90vw] object-contain border border-white/10 shadow-2xl"
              />
              <div className="mt-4 text-center max-w-xl px-4">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#FFCC00] mb-1">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")} · {activeSlide.label}
                </p>
                {activeSlide.names?.length > 0 && (
                  <p className="text-sm text-white/80">
                    {activeSlide.names.join(" · ")}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default DepartmentDetail;
