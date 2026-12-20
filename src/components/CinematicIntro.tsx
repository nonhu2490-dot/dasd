import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { TenantConfig } from '../types/realEstate';
import { HERO_FALLBACK_IMAGE } from '../data/defaults';

interface CinematicIntroProps {
  tenant: TenantConfig;
  onComplete: () => void;
}

const INTRO_DURATION_MS = 5000;

export function CinematicIntro({ tenant, onComplete }: CinematicIntroProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Start smooth theatrical exit right before 5.0s so total runtime is exactly 5.0s
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 4350);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, INTRO_DURATION_MS);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 240);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: exiting ? 0.62 : 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#041122] text-white overflow-hidden select-none flex items-center justify-center"
      role="presentation"
      aria-label="Abertura cinematográfica Imóvel Ici"
    >
      {/* 1. Full-bleed realistic Brasília architectural panorama with slow Ken Burns zoom */}
      <motion.div
        initial={{ scale: 1.0, opacity: 0.25 }}
        animate={{ scale: 1.12, opacity: 0.88 }}
        transition={{ duration: 5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_FALLBACK_IMAGE}
          alt="Panorama arquitetônico de Brasília - DF"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* 2. Realistic deep cinema twilight vignette & color grading */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 48%, rgba(0,38,82,0.42) 0%, rgba(4,17,34,0.78) 65%, rgba(2,9,18,0.96) 100%)',
        }}
      />

      {/* 3. Subtle warm golden-hour atmospheric glow rising from horizon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: [0, 0.55, 0.35, 0.6], scale: [0.85, 1.08, 1.0, 1.12] }}
        transition={{ duration: 4.8, ease: 'easeInOut' }}
        className="absolute inset-x-0 bottom-[-12%] h-[58%] pointer-events-none will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 100%, rgba(245,130,32,0.34) 0%, rgba(0,102,204,0.16) 45%, transparent 72%)',
        }}
      />

      {/* 4. Anamorphic horizontal light flare sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-115%', opacity: 0 }}
        animate={{ x: '115%', opacity: [0, 0.85, 0.45, 0] }}
        transition={{ duration: 2.3, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[48%] left-0 right-0 h-[2px] pointer-events-none will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(245,166,91,0.18) 25%, rgba(255,244,225,0.95) 50%, rgba(125,195,255,0.5) 70%, transparent 100%)',
          boxShadow: '0 0 28px 6px rgba(245,130,32,0.45), 0 0 60px 10px rgba(0,102,204,0.28)',
        }}
      />

      {/* 5. Pure GPU-composited golden sunlit bokeh motes (zero heavy canvas JS) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: '12%', top: '68%', size: 6, delay: 0.1, dur: 4.6 },
          { left: '24%', top: '34%', size: 4, delay: 0.4, dur: 4.2 },
          { left: '38%', top: '76%', size: 7, delay: 0.2, dur: 4.8 },
          { left: '53%', top: '22%', size: 5, delay: 0.6, dur: 4.4 },
          { left: '67%', top: '72%', size: 8, delay: 0.0, dur: 4.9 },
          { left: '79%', top: '30%', size: 5, delay: 0.5, dur: 4.3 },
          { left: '88%', top: '62%', size: 6, delay: 0.3, dur: 4.7 },
          { left: '46%', top: '60%', size: 4, delay: 0.7, dur: 4.1 },
        ].map((mote, i) => (
          <motion.span
            key={i}
            initial={{ y: 24, opacity: 0, scale: 0.7 }}
            animate={{ y: -56, opacity: [0, 0.55, 0.25, 0], scale: [0.7, 1.15, 0.9] }}
            transition={{ duration: mote.dur, delay: mote.delay, ease: 'easeOut' }}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            className="absolute rounded-full bg-amber-200/80 shadow-[0_0_16px_4px_rgba(245,166,91,0.45)] will-change-transform"
          />
        ))}
      </div>

      {/* 6. Giant borderless theatrical brand title — NO circle, NO square, NO card box */}
      <div className="relative z-10 w-full px-5 sm:px-10 flex flex-col items-center justify-center text-center">
        {/* Top subtle line kicker */}
        <motion.p
          initial={{ opacity: 0, y: 14, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] sm:text-xs md:text-sm font-semibold uppercase text-amber-200/95 mb-2 sm:mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
        >
          Brasília — Distrito Federal
        </motion.p>

        {/* Massive cinematic open-air title with mask reveal & specular light sweep */}
        <div className="relative overflow-hidden py-1 sm:py-2">
          <motion.h1
            initial={{ y: '108%', opacity: 0, scale: 0.94 }}
            animate={{ y: '0%', opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold leading-[0.95] tracking-[-0.03em] whitespace-nowrap will-change-transform"
            style={{
              fontSize: 'clamp(3.2rem, 12vw, 9.2rem)',
              textShadow:
                '0 12px 44px rgba(0, 0, 0, 0.65), 0 2px 14px rgba(0, 47, 95, 0.85)',
            }}
          >
            <span className="text-white">Imóvel </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #FFD29D 0%, #F58220 48%, #FF9F45 100%)',
              }}
            >
              Ici
            </span>
          </motion.h1>

          {/* Diagonal cinema sheen passing directly over the giant title */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '-130%' }}
            animate={{ x: '130%' }}
            transition={{ duration: 1.5, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 pointer-events-none will-change-transform"
            style={{
              background:
                'linear-gradient(108deg, transparent 32%, rgba(255,255,255,0.42) 50%, transparent 68%)',
              mixBlendMode: 'overlay',
            }}
          />
        </div>

        {/* Center-expanding architectural horizon hairline */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1.5px] w-48 sm:w-80 md:w-[440px] my-4 sm:my-5 origin-center will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(245,130,32,0.95) 50%, transparent 100%)',
          }}
        />

        {/* Slogan & Official Credential */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-base sm:text-xl md:text-2xl font-semibold text-white/95 tracking-tight max-w-2xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]"
        >
          {tenant.slogan || 'Seu imóvel, no lugar certo!'}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 sm:mt-3 text-xs sm:text-sm font-medium text-slate-200/90 tracking-[0.08em]"
        >
          Imóvel Aqui (@imovel_ici) · {tenant.creci || 'Credenciada Quadraimob'} ·{' '}
          {tenant.phone || '(61) 98448-1401'}
        </motion.p>
      </div>

      {/* Skip control (subtle, accessible, instant exit) */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wider uppercase text-white/85 hover:text-white bg-black/25 hover:bg-black/45 backdrop-blur-xs rounded-md transition-colors cursor-pointer"
      >
        Pular intro
      </button>

      {/* Precision 5.0-second timeline progress bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[3px] bg-white/10 overflow-hidden"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 4.9, ease: 'linear' }}
          className="h-full origin-left will-change-transform"
          style={{
            background: 'linear-gradient(90deg, #0066CC 0%, #F58220 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}
