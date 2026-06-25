'use client';

import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Sparkles, Crown } from 'lucide-react';
import Reveal from './ui/Reveal';
import { signatureDishes, pickName } from '@/lib/menu';
import { formatPrice } from '@/lib/format';

export default function SignatureDishes() {
  const t = useTranslations('signature');
  const tc = useTranslations('common');
  const locale = useLocale();

  const [lead, ...rest] = signatureDishes;

  return (
    <section id="signature" className="section overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-x relative">
        <Reveal className="mb-14 text-center">
          <span className="kicker justify-center">
            <Crown className="h-3.5 w-3.5" />
            {t('kicker')}
          </span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-ivory/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="lg:row-span-2">
            <article className="group relative h-full min-h-[24rem] overflow-hidden rounded-3xl border border-gold/15">
              <Image
                src={lead.image}
                alt={pickName(lead.name, locale)}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900 via-cocoa/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="badge-hit mb-3">
                  <Sparkles className="h-3 w-3" />
                  {t('premium')}
                </span>
                <h3 className="font-heading text-2xl font-medium uppercase tracking-wide text-ivory sm:text-3xl">
                  {pickName(lead.name, locale)}
                </h3>
                <p className="mt-2 max-w-md text-sm font-light text-ivory/70">
                  {t(`descriptions.${lead.descKey}`)}
                </p>
                <p className="mt-4 text-xl font-bold text-gold">
                  {formatPrice(lead.price)} {tc('currency')}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((dish, i) => (
              <Reveal key={dish.descKey} delay={i * 0.08}>
                <article className="group relative h-48 overflow-hidden rounded-2xl border border-gold/15">
                  <Image
                    src={dish.image}
                    alt={pickName(dish.name, locale)}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900 via-cocoa/40 to-transparent" />
                  {dish.premium && (
                    <span className="badge-hit absolute right-3 top-3">
                      <Sparkles className="h-3 w-3" />
                      {t('premium')}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-heading text-base font-medium uppercase leading-tight tracking-wide text-ivory">
                      {pickName(dish.name, locale)}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-gold">
                      {formatPrice(dish.price)} {tc('currency')}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
