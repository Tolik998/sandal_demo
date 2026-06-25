'use client';

import { useTranslations } from 'next-intl';
import { AtSign, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import Logo from './ui/Logo';
import { restaurant, whatsappLink } from '@/lib/restaurant';

const NAV = ['about', 'menu', 'signature', 'cabins', 'gallery', 'contact'] as const;

export default function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');

  return (
    <footer className="relative border-t border-gold/15 bg-cocoa-900">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-ivory/50">
            {t('tagline')}
          </p>
          <a
            href={restaurant.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-3 rounded-full border border-gold/10 bg-ivory/5 px-4 py-2.5 transition-colors hover:border-gold/50"
          >
            <AtSign className="h-5 w-5 text-gold" />
            <span className="text-sm font-bold text-ivory">{restaurant.social.instagramHandle}</span>
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest2 text-ivory/40">
            {t('nav')}
          </h3>
          <ul className="space-y-2.5">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm font-medium text-ivory/60 transition-colors hover:text-gold"
                >
                  {tn(id)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-widest2 text-ivory/40">
            {t('contacts')}
          </h3>
          <ul className="space-y-3 text-sm text-ivory/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {restaurant.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${restaurant.phoneRaw}`} className="hover:text-gold">
                {restaurant.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold" />
              {restaurant.hours.label}
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle className="h-4 w-4" />
            {tn('book')}
          </a>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} {restaurant.name}. {t('rights')}
          </p>
          <p className="text-xs text-ivory/30">{t('madeWith')}</p>
        </div>
      </div>
    </footer>
  );
}
