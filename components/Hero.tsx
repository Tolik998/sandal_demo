'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Clock, CalendarCheck, ChevronDown } from 'lucide-react';
import { restaurant, WHATSAPP_DEFAULT } from '@/lib/restaurant';
import { IMG } from '@/lib/menu';
import TreeMark from './ui/TreeMark';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={IMG.hero}
          alt="Кафе Sandal"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa-900 via-cocoa/85 to-cocoa/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900 via-transparent to-cocoa/70" />
      </div>

      <div className="pointer-events-none absolute -right-20 top-1/4 h-[26rem] w-[26rem] rounded-full bg-gold/15 blur-[130px]" />
      <TreeMark className="pointer-events-none absolute -bottom-6 right-8 hidden h-80 w-80 text-gold/10 md:block" />

      <div className="container-x relative z-10 pt-28">
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest2 text-gold"
        >
          {t('kind')}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading max-w-3xl text-4xl sm:text-6xl lg:text-7xl"
        >
          {t('title')}{' '}
          <span className="block font-display normal-case italic tracking-normal text-gradient-gold">
            {t('titleAccent')}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/70 sm:text-lg"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <div className="pill !border-gold/40 !bg-gold/10">
            <Star className="h-4 w-4 fill-gold text-gold" />
            <span className="text-sm font-bold text-ivory">
              {t('ratingLabel', {
                value: restaurant.rating.value,
                count: restaurant.rating.count,
              })}
            </span>
          </div>
          <div className="pill">
            <Clock className="h-4 w-4 text-gold" />
            <span className="text-sm font-semibold text-ivory">
              {t('hours', { open: restaurant.hours.open, close: restaurant.hours.close })}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary animate-pulse-glow !px-8 !py-4 !text-sm"
          >
            <CalendarCheck className="h-5 w-5" />
            {t('cta')}
          </a>
          <a href="#menu" className="btn-ghost !px-8 !py-4 !text-sm">
            {t('ctaMenu')}
          </a>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-ivory/40 transition-colors hover:text-gold"
      >
        <span className="text-[10px] uppercase tracking-widest2">{t('scroll')}</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
