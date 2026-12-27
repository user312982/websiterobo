import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { activities } from '../data/activities';

const featuredActivities = activities.slice(0, 3);

const ActivitiesHome = () => {
    return (
        <section
            id="activities"
            className="py-20 md:py-32 px-6 md:px-16 bg-[#020403] relative border-t border-white/5 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
                    <div>
                        <span className="text-[#FFCC00] text-xs font-mono font-bold uppercase tracking-[0.25em] mb-4 block">
                            Kabinet Evolutix · Log &amp; Agenda
                        </span>
                        <h2 className="text-4xl md:text-6xl font-rajdhani font-bold text-white leading-none tracking-tight">
                            RECENT <span className="text-[#FFCC00]">ACTIVITIES</span>
                        </h2>
                    </div>

                    <Link
                        to="/activities"
                        className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-white hover:text-[#FFCC00] transition-colors w-fit"
                    >
                        <span>View All Activities ({activities.length})</span>
                        <span className="w-8 h-8 rounded-full border border-white/20 group-hover:border-[#FFCC00] group-hover:bg-[#FFCC00] group-hover:text-black flex items-center justify-center transition-all duration-300">
                            →
                        </span>
                    </Link>
                </div>

                {/* 3 Featured Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredActivities.map((act, index) => {
                        const cover = act.photos?.[0]?.src;

                        return (
                            <motion.div
                                key={act.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.55, delay: index * 0.08 }}
                            >
                                <Link
                                    to="/activities"
                                    className="group flex flex-col h-full bg-[#070907] border border-white/10 hover:border-[#FFCC00]/60 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                                >
                                    {/* Media or Clean Editorial Top Block */}
                                    {cover ? (
                                        <div className="aspect-[16/10] w-full bg-[#0B0D0B] overflow-hidden border-b border-white/10 relative">
                                            <img
                                                src={cover}
                                                alt={act.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute top-3 left-3 bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-white backdrop-blur-sm">
                                                {act.photos.length} Photos
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#0F120F] via-[#0A0C0A] to-[#050705] border-b border-white/10 p-6 flex flex-col justify-between relative overflow-hidden">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FFCC00]/80">
                                                    {act.division}
                                                </span>
                                                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 border border-white/10 px-2 py-0.5">
                                                    {act.pendingPhotos ? 'Photos Soon' : 'IG Recap'}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-3xl font-rajdhani font-bold text-white/15 uppercase tracking-wider leading-none select-none">
                                                    {act.category}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-grow justify-between">
                                        <div>
                                            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-widest mb-3">
                                                <span className="text-[#FFCC00]">{act.date}</span>
                                                <span className="text-white/20">•</span>
                                                <span className="text-[#88998C]">{act.category}</span>
                                            </div>
                                            <h3 className="text-xl font-rajdhani font-bold text-white group-hover:text-[#FFCC00] transition-colors leading-snug mb-3">
                                                {act.title}
                                            </h3>
                                            <p className="text-[#88998C] text-sm leading-relaxed line-clamp-3">
                                                {act.description}
                                            </p>
                                        </div>

                                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
                                            <span className="truncate pr-2">{act.location}</span>
                                            <span className="text-[#FFCC00] group-hover:translate-x-1 transition-transform flex-shrink-0">
                                                →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ActivitiesHome;
