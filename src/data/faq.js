export const faqCategories = [
  {
    id: 'basics',
    title: 'The basics',
    items: [
      { q: 'What exactly is HuluxTV?', a: 'HuluxTV is an IPTV subscription. Live television and a big library of films and series reach your screen through your home internet, with no dish on the roof and no cable box. You add a player app to a TV, stick, phone or computer, enter one login, and the channel list fills in. Each common device has an [install guide](/installation/).' },
      { q: 'Is the name written HuluxTV, Hulux TV or HuluxTV IPTV?', a: 'All three point to the same service. The spelling used on this site is HuluxTV, while people also type Hulux TV, HuluxTV IPTV or Hulux TV IPTV (and sometimes huluxtvs, the way our web address is spelled) into search. Whichever you use, you land in the right place.' },
      { q: 'What is in a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ VOD films and series, grouped by country and category, in 4K and Full HD, plus a programme guide. The [channels page](/channels/) shows how the line-up is arranged.' },
      { q: 'Do I need a dish, an aerial or a set-top box?', a: 'No. Everything arrives over your internet connection. You need a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test HuluxTV before I pay?', a: 'Yes. Fill in the [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV first.' },
      { q: 'Where does it work best?', a: 'It is built for homes in the USA, Canada and Europe, and the list carries channels from all over the world. Living elsewhere? [Ask us first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'Three lengths are on offer: 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total next to its monthly equivalent.' },
      { q: 'What is a screen?', a: 'One device playing at one moment. You can set the app up on as many devices as you like. The plan only limits how many of them play together.' },
      { q: 'Is a 2-screen plan better value than two single plans?', a: 'It is. A 2-screen plan costs 10% less than two 1-screen plans of the same length, which suits couples and shared homes.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or renew.' },
      { q: 'Will I be billed again automatically?', a: 'No. This website stores no card details, so nothing renews by itself. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the full list.' },
      { q: 'Which player app should I choose?', a: 'It depends on the device. When you order, the team recommends a player that behaves well on your model, and the [login help](/support/getting-started/#login-details) explains what each type of app asks for.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection as long as you stay within the screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How will I get my login?', a: 'When the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is it difficult to set up?', a: 'No. Install a player, enter the details and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a programme guide included?', a: 'Yes. The EPG is part of every plan and appears in apps that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) normally cures it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'When a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you may ask for a refund. The details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'When something goes wrong',
    items: [
      { q: 'How much bandwidth do I need?', a: 'Count on roughly 10 Mbps per Full HD screen and 25 Mbps or more per 4K screen. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through each check in order.' },
      { q: 'One channel refuses to play. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More remedies are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. People answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes, and no card is needed. The team sends your test access in a WhatsApp message.' },
  { q: 'What should I test?', a: 'The live channels you actually watch, the programme guide, and how the picture looks on your own device and line. List your must-have channels in the form, and read the [plan guide](/blog/choose-an-iptv-plan/) for more ideas.' },
  { q: 'What happens after the trial?', a: 'Nothing is charged. If you want to carry on, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address printed under the box when the team answers.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get a panel?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'May I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The HuluxTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [install guides](/installation/).' },
];
