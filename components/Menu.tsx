'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Reveal from './ui/Reveal';
import { menu, pickName, type MenuItem } from '@/lib/menu';
import { formatPrice } from '@/lib/format';

function Row({ item }: { item: MenuItem }) {
  const t = useTranslations('menu');
  const locale = useLocale();
  return (
    <div className="price-row">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h4
            className={`font-display text-lg font-medium leading-tight ${
              item.premium ? 'text-gradient-gold' : 'text-ivory'
            }`}
          >
            {pickName(item.name, locale)}
          </h4>
          {item.premium && (
            <span className="badge-hit">
              <Sparkles className="h-3 w-3" />
              {t('premium')}
            </span>
          )}
        </div>
        {item.note && <p className="mt-0.5 text-xs font-light text-ivory/40">{item.note}</p>}
      </div>
      <div className="shrink-0 font-display text-lg font-bold text-gold">
        {formatPrice(item.price)}{' '}
        <span className="text-xs font-medium text-ivory/40">{t('currency')}</span>
      </div>
    </div>
  );
}

export default function Menu() {
  const t = useTranslations('menu');
  const [active, setActive] = useState(menu[0].id);
  const category = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="section bg-warm">
      <div className="container-x">
        <Reveal className="mb-10 text-center">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-ivory/60">{t('subtitle')}</p>
        </Reveal>

        <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 lg:flex-wrap lg:justify-center">
          {menu.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`tab-pill ${isActive ? 'text-cocoa' : 'text-ivory/55 hover:text-ivory'}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sandal-tab"
                    className="absolute inset-0 rounded-full bg-gold shadow-glow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t(`categories.${cat.labelKey}`)}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid gap-x-12 lg:grid-cols-[1.3fr_1fr] lg:items-start"
          >
            <div className="card-surface order-2 p-6 sm:p-8 lg:order-1">
              {category.items.map((item) => (
                <Row key={item.name.ru} item={item} />
              ))}
            </div>

            <div className="order-1 mb-6 lg:order-2 lg:sticky lg:top-28 lg:mb-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/15">
                <Image
                  src={category.image}
                  alt={t(`categories.${category.labelKey}`)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/85 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="font-heading text-2xl font-medium uppercase tracking-widest text-ivory">
                    {t(`categories.${category.labelKey}`)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
