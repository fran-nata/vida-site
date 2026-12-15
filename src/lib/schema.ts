import { site } from './site';
import { cities } from '../data/cities';

export const BUSINESS_ID = `${site.domain}/#business`;
/** Use wherever a Service needs a provider or an Article a publisher. */
export const businessRef = { '@id': BUSINESS_ID };
export const cityLd = (name: string) => ({ '@type': 'City', name });

export const GBP_URL = 'https://www.google.com/maps/place/Vida+Vitres+Inc./data=!4m2!3m1!1s0x28eb9f9aa4c249dd:0x8d72afe61eff6322';
const socialProfiles = ['https://www.facebook.com/vidavitres', 'https://www.instagram.com/vidavitres'];

const extraCities = ['Pierrefonds-Roxboro', 'Dorval', 'Brossard', 'Boucherville', 'Saint-Lambert'];

export const areaServed = [
  ...extraCities.slice(0, 1).map(cityLd),
  { '@type': 'AdministrativeArea', name: 'West Island', alternateName: "Ouest-de-l'Île" },
  ...cities.map((c) => cityLd(c.name)),
  ...extraCities.slice(1).map(cityLd),
];

export const businessLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': BUSINESS_ID,
  name: 'Vida Vitres Inc.',
  url: `${site.domain}/`,
  logo: `${site.domain}/icon-512.png`,
  image: `${site.domain}/images/quartier-residentiel-grand-montreal-pellicule-fenetre.jpg`,
  telephone: site.phoneHref.replace('tel:', ''),
  priceRange: '$350–$4,500+',
  // Town only: the business is a service-area business and publishes no street address.
  address: { '@type': 'PostalAddress', addressLocality: 'Pierrefonds', addressRegion: 'QC', addressCountry: 'CA' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
  ],
  hasMap: GBP_URL,
  sameAs: [GBP_URL, ...socialProfiles],
  areaServed,
};
