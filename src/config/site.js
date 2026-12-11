/**
 * HuluxTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'HuluxTV',
  shortName: 'HuluxTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Hulux TV', 'HuluxTV IPTV', 'Hulux TV IPTV', 'huluxtvs iptv', 'hulux tv iptv subscription', 'huluxtvs.shop'],
  contentUpdated: '2026-12-11',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.huluxtvs.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport and films in 4K.',
  description:
    'HuluxTV is an IPTV subscription for homes in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series in 4K, a programme guide, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/huluxtvs-share.png',
  themeColor: '#f5f4f1',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'HuluxTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, could you tell me more about your IPTV plans?`,
  header: `Hello ${B}, I have a question before I order.`,
  support: `Hello ${B}, I need a hand with my setup.`,
  help: (topic) => `Hello ${B}, I read "${topic}" in the help centre but still need help.`,
  installation: (device) => `Hello ${B}, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: `Hello ${B}, could you check whether the channels I follow are in your line-up?`,
  category: (name) => `Hello ${B}, tell me more about your ${name} section, please.`,
  freeTrial: `Hello ${B}, I would like to try the free trial.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, please send me details about becoming a reseller.`,
  resellerDemo: `Hello ${B}, may I see the reseller panel before buying credits?`,
  footer: `Hello ${B}, I have a question for your team.`,
};
