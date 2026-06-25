/**
 * Central configuration for "Sandal" cafe — single source of truth for
 * contacts, social links, geo, hours and rating.
 */

export const restaurant = {
  name: 'Sandal',
  kind: 'Кафе',
  city: 'Кокшетау',
  country: 'KZ',
  address: 'ул. Акана Серэ, 139, Кокшетау',
  addressFull: 'ул. Акана Серэ, 139, Кокшетау, Казахстан',

  phone: '+7 776 036 07 37',
  phoneRaw: '77760360737',

  hours: {
    open: '11:00',
    close: '01:00',
    label: 'Ежедневно 11:00–01:00',
  },

  rating: {
    value: 4.8,
    count: 383,
  },

  // Kokshetau centre — placeholder coordinates for the map embed.
  geo: {
    lat: 53.2858,
    lng: 69.3954,
  },

  social: {
    instagram: 'https://www.instagram.com/sandal.kokshetau',
    instagramHandle: '@sandal.kokshetau',
  },

  links: {
    whatsapp:
      'https://wa.me/77760360737?text=Здравствуйте!%20Хочу%20забронировать%20столик.',
  },
} as const;

/** WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? 'Здравствуйте! Хочу забронировать столик.';
  return `https://wa.me/${restaurant.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_DEFAULT = whatsappLink();
