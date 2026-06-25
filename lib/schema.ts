import { restaurant } from './restaurant';

/** JSON-LD structured data (schema.org Restaurant) for SEO / rich results. */
export function restaurantJsonLd(baseUrl = 'https://sandal-cafe.kz') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    description:
      'Кафе Sandal в Кокшетау: европейско-азиатская кухня, приватные кабины, широкое меню от завтраков до стейков. Рейтинг 4.8. Работаем до 1 ночи.',
    url: baseUrl,
    telephone: restaurant.phone,
    servesCuisine: ['European', 'Asian', 'Grill', 'Cafe'],
    priceRange: '₸₸',
    image: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Акана Серэ, 139',
      addressLocality: restaurant.city,
      addressCountry: restaurant.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: restaurant.hours.open,
      closes: '01:00',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
      bestRating: 5,
    },
    acceptsReservations: true,
    sameAs: [restaurant.social.instagram],
  };
}
