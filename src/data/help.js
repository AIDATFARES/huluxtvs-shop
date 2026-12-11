/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'HuluxTV Setup Help: Plan, Login & First Channel',
    metaDescription: 'HuluxTV setup help: pick a plan, get your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K, with 24/7 WhatsApp support.',
    intro: 'Your first day with HuluxTV, from choosing a plan to the first channel on the screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens when you order',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so all you do is press send.',
          'A team member replies, confirms the price and payment method, then switches your line on. This website never takes a payment itself.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will receive',
        body: [
          'You get one of three login styles: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players because it carries the groups, the guide and the VOD library together. An M3U link opens in almost any player, VLC included. A MAG portal is for MAG boxes only and is tied to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'HuluxTV plays inside third-party player apps, and the best one varies by device. The team names a player that works well on your model right now.',
          'Install it, then follow the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Type the details exactly as sent. Logins are case-sensitive, and a trailing space causes an error. The first sync pulls down the channel list and the guide, which may take a minute or two.',
          'When it is done, star the channels you watch most so they rise to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with your answers ready to send.',
          'The team replies with test access. You pay nothing and choose a plan only if you like what you see. The [plan guide](/blog/choose-an-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'HuluxTV Fixes: Buffering, Login Errors & EPG',
    metaDescription: 'HuluxTV fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, with 24/7 WhatsApp help when a quick fix is not enough.',
    intro: 'Quick remedies for the problems people report most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then use a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Check that you are inside your plan’s screen count: a phone or a second TV left playing is counted too. The [buffering guide](/blog/fix-iptv-buffering/) explains each step in depth.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects my login',
        body: [
          'Enter the details again by hand. Watch for capital letters, zero versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The programme guide (EPG) is blank',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'A few players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Try two or three other channels. If they play, just that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick a full stick is the usual cause.',
          'If it still crashes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'HuluxTV Billing: Renewals, Screens & Refunds',
    metaDescription: 'HuluxTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, extra screens, refunds and how to keep your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves because this site stores no card details. Write to the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Want one more screen? Send your current plan details through the [contact page](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'When a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
