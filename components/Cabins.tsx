'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { DoorClosed, MessageCircle } from 'lucide-react';
import Reveal from './ui/Reveal';
import { IMG } from '@/lib/menu';
import { whatsappLink } from '@/lib/restaurant';

export default function Cabins() {
  const t = useTranslations('cabins');
  const tags = t.raw('tags') as string[];

  return (
    <section id="cabins" className="section bg-cocoa-800/40">
      <div className="container-x">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-gold/15 bg-cocoa-800 lg:grid-cols-2">
            <div className="relative min-h-[16rem] overflow-hidden lg:min-h-full">
              <Image
                src={IMG.cabin}
                alt="Приватная кабина Sandal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-cocoa-800 lg:bg-gradient-to-l" />
            </div>

            <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
              <span className="kicker">
                <DoorClosed className="h-3.5 w-3.5" />
                {t('kicker')}
              </span>
              <h2 className="heading text-3xl sm:text-4xl">{t('title')}</h2>
              <p className="max-w-md text-sm font-light leading-relaxed text-ivory/60 sm:text-base">
                {t('text')}
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-gold-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={whatsappLink('Здравствуйте! Хочу забронировать приватную кабину в Sandal.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-2 w-fit"
              >
                <MessageCircle className="h-4 w-4" />
                {t('cta')}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
