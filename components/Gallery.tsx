'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from './ui/Reveal';
import { IMG } from '@/lib/menu';

const PHOTOS = [
  { src: IMG.interior, span: 'row-span-2' },
  { src: IMG.steaks, span: '' },
  { src: IMG.shashlik, span: '' },
  { src: IMG.cabin, span: 'row-span-2' },
  { src: IMG.tomyam, span: '' },
  { src: IMG.hachapuri, span: '' },
  { src: IMG.desserts, span: '' },
  { src: IMG.coffee, span: '' },
] as const;

export default function Gallery() {
  const t = useTranslations('gallery');
  const reduce = useReducedMotion();

  return (
    <section id="gallery" className="section">
      <div className="container-x">
        <Reveal className="mb-12 text-center">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-ivory/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={i}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl border border-gold/15 ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt="Sandal"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
