import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-11';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“HuluxTV”, “we”, “us”)` : 'HuluxTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'HuluxTV Terms of Service: Orders, Screens, Use',
    metaDescription: 'HuluxTV terms of service: how an IPTV plan is ordered and switched on, screens playing at once, household use, refunds and support, stated before you buy.',
    description: 'The ground rules for browsing this website and buying a HuluxTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover every visit to ${domain} and every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['HuluxTV provides access to an internet television service. After your order is confirmed we send login details that you enter into a compatible player app made by someone else. We neither make nor control those apps.', 'The channel and VOD line-up changes over time. If a particular channel matters to you, ask the [team](/contact/) before paying, or start with a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by messaging us on WhatsApp, directly or through the [pricing page](/pricing/) and the [order form](/order/), which only write the message for you. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play at the same time. You can install the player on more devices, but only that number may stream together.', 'The login is for your household. Passing it to people outside your home, reselling it or publishing it is not permitted, and such lines may be suspended. Resale is available only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service unlawfully, not to disturb its operation, not to record or redistribute streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, yet your experience also rests on your internet line, your device and third-party apps beyond our control. We cannot guarantee uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect those who create content. The [DMCA & Copyright Policy](/dmca/) describes how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, HuluxTV is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights are untouched.'] },
      { h: '10. Updates to the terms', p: ['These terms may be revised from time to time. The date at the top shows which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Message us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'HuluxTV Privacy Policy: Data, Cookies, WhatsApp',
    metaDescription: 'HuluxTV privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and how to use your rights.',
    description: 'What this website and the HuluxTV team collect, the reason for it and the choices you have.',
    sections: [
      { h: '1. Who controls your data', p: [`This policy explains how ${operator} treats personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as an IP address, a browser type and the pages requested, so the site can be delivered securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. One small flag is kept in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes we will update the policy and ask for consent where the law requires.'] },
      { h: '4. WhatsApp chats', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp belongs to WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers that help operate the service, or when the law requires.'] },
      { h: '8. Your rights', p: [`To view, correct or erase your data, message us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may grant further rights.`] },
      { h: '9. Changes', p: ['This policy may change. The “last updated” date shows the version in force.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'HuluxTV Refund Policy: 5-Day Window for Faults',
    metaDescription: 'HuluxTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, request a refund. Steps and conditions explained.',
    description: 'When a HuluxTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Time to resolve a fault'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. When it cannot be fixed in that time you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When it does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not cover a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), the choice of player or [buffering](/blog/fix-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How you are repaid', p: ['Approved refunds go back by the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing here reduces the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'HuluxTV DMCA & Copyright Policy: How Notices Work',
    metaDescription: 'HuluxTV DMCA and copyright policy: how rights holders submit a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with HuluxTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['HuluxTV respects content owners and expects customers to do likewise. We read every copyright notice and act on valid ones, which may mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices through [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe is infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed in error, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed by mistake, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Their use does not imply endorsement.'] },
    ],
  },
};
