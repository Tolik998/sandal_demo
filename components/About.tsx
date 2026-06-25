'use client';

import { useTranslations } from 'next-intl';
import { DoorClosed, UtensilsCrossed, MoonStar, Sparkles } from 'lucide-react';
import Reveal from './ui/Reveal';
import TreeMark from './ui/TreeMark';

const CARDS: { key: string; Icon: typeof DoorClosed; accent?: boolean }[] = [
  { key: 'cabins', Icon: DoorClosed, accent: true },
  { key: 'cuisine', Icon: UtensilsCrossed },
  { key: 'late', Icon: MoonStar },
  { key: 'variety', Icon: Sparkles },
];

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="section bg-warm">
      <TreeMark className="pointer-events-none absolute right-0 top-8 hidden h-40 w-40 text-gold/5 lg:block" />
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-ivory/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ key, Icon, accent }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <div
                className={`card-surface group h-full p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-glow ${
                  accent ? 'border-gold/30 bg-gradient-to-b from-gold/10 to-cocoa-800/70' : ''
                }`}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-medium uppercase tracking-wide text-ivory">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-ivory/55">
                  {t(`cards.${key}.text`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
