'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';
import Reveal from './ui/Reveal';

const ITEMS = ['hours', 'cabins', 'kids', 'parking', 'cuisine'] as const;

export default function Faq() {
  const t = useTranslations('faq');
  const [open, setOpen] = useState<string | null>('hours');

  return (
    <section className="section bg-cocoa-800/40 bg-warm">
      <div className="container-x max-w-3xl">
        <Reveal className="mb-12 text-center">
          <span className="kicker justify-center">
            <HelpCircle className="h-3.5 w-3.5" />
            {t('kicker')}
          </span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
        </Reveal>

        <div className="space-y-3">
          {ITEMS.map((id, i) => {
            const isOpen = open === id;
            return (
              <Reveal key={id} delay={i * 0.05}>
                <div
                  className={`card-surface overflow-hidden transition-colors ${
                    isOpen ? 'border-gold/40' : ''
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-medium text-ivory">
                      {t(`items.${id}.q`)}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-gold text-cocoa' : 'bg-ivory/5 text-gold'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-5 pb-5 text-sm font-light leading-relaxed text-ivory/60">
                          {t(`items.${id}.a`)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
