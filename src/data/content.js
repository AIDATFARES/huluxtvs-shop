/** Marketing content blocks. Every claim here must stay accurate for HuluxTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'Domestic leagues, cup nights and international fixtures, each listed in the guide before kick-off so you know where to tune in.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, NHL and MLB packages', text: 'American league packages with one channel per game, so a busy Sunday does not turn into a search party.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand prix weekends, boxing cards and MMA events gather in their own groups on the days they are on.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films you can browse like a shelf', text: 'More than 200,000 VOD titles with poster art, a rating and a short synopsis, from this year’s releases to old favourites.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Series are split into seasons and episodes. Start at episode one or jump back to where you stopped last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'An Ultra HD corner', text: 'The 4K channels and titles live side by side, with Full HD versions close by for older sets and slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels, from the first bulletin of the morning to the late-night round-up.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their local affiliates sorted by city, each row showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Cooking, travel, music, documentaries', text: 'Something for the evenings without a match: factual series, food shows, travel, reality and music channels.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ shows', text: 'Children’s channels have their own groups, and most player apps let you put a PIN lock on the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film night', text: 'Animated features and all-ages titles in the VOD library, ready for a rainy Saturday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels in your first language', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for homes that switch between two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose a plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to look first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send it on WhatsApp', text: 'Your selection becomes a ready-made message. Once payment is agreed, your [login details](/support/getting-started/#login-details) arrive in that same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Log in and watch', text: 'Follow the [guide for your device](/installation/), type the login and the channel list loads. A person is online if you hit a snag.', href: '/installation/', cta: 'Find your install guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/shots/${name}.webp`;

const SIZE = {
  'hx-shot-01': [1920, 992], 'hx-shot-02': [1920, 989], 'hx-shot-03': [1920, 994], 'hx-shot-04': [1920, 997],
  'hx-shot-05': [1920, 988], 'hx-shot-06': [1920, 991], 'hx-shot-07': [1920, 989], 'hx-shot-08': [1920, 989],
  'hx-shot-09': [1920, 985],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'film-shelf', tag: 'Films', image: S('hx-shot-01'), title: 'A shelf of film posters', text: 'A streaming-style film category open in the player, with poster art, ratings and release years in rows.' },
  { id: 'uk-football', tag: 'Football', image: S('hx-shot-02'), title: 'Football on a sports group', text: 'A UK sports group on the left and a live match in the player, with the programme line beneath.' },
  { id: 'nbc-cities', tag: 'Networks', image: S('hx-shot-03'), title: 'Network stations by city', text: 'Affiliates of one US network listed city by city, with a nature programme playing beside the list.' },
  { id: 'nfl-package', tag: 'American football', image: S('hx-shot-04'), title: 'An NFL package list', text: 'Numbered replay channels in an NFL group, and a game on the field in the preview window.' },
  { id: 'mlb-package', tag: 'Baseball', image: S('hx-shot-05'), title: 'Baseball package channels', text: 'An MLB group with a numbered channel per game and a pitcher shown in the player pane.' },
  { id: 'nba-package', tag: 'Basketball', image: S('hx-shot-06'), title: 'Basketball games in a package', text: 'A basketball group listing one channel per game, with a summer league game on the court.' },
  { id: 'news-network', tag: 'News & drama', image: S('hx-shot-07'), title: 'A news network group', text: 'A network’s local stations in one list with a drama scene playing on the right.' },
  { id: 'film-action', tag: 'Films', image: S('hx-shot-08'), title: 'An action film from the category list', text: 'A film opened from the action category, with the progress bar and controls visible.' },
  { id: 'kids-special', tag: 'Kids', image: S('hx-shot-09'), title: 'A cartoon special', text: 'An animated holiday special playing from the kids’ category, with the category list at its side.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'programme guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home regions' },
];

export const features = [
  { icon: 'spark', title: '4K when the source offers it', text: 'Many channels and titles stream in 4K and the rest in Full HD. The result also depends on your set and on [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that loads', text: 'The [EPG](/support/troubleshooting/#blank-guide) shows in supported apps, so you see what is on now and what comes next.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started help](/support/getting-started/#login-details) tells you which one your app expects.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [line-up](/channels/) stays easy to scan.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Install the app on every device you own. The [screens on your plan](/pricing/) set how many may play at once.' },
  { icon: 'chat', title: 'People, not a chatbot', text: 'Message the [support team](/support/) at any hour and someone looks at your setup with you.' },
  { icon: 'gift', title: 'Try before you buy', text: 'Ask for a [free trial](/free-trial/) and test the picture on your own TV and your own line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Test HuluxTV on your own screen with a [free trial](/free-trial/) before paying anything.' },
  { icon: 'plans', title: 'Totals, not teasers', text: '[Each plan](/pricing/) states its length, its screens and its full price. No contract and no add-ons later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];

/** Posters for the sideways strip (files in /public/images/posters). */
export const posters = [
  { n: '01', title: 'In the Grey' },
  { n: '02', title: 'Elize' },
  { n: '03', title: 'The Odyssey' },
  { n: '04', title: 'Renfield' },
  { n: '05', title: 'The Covenant' },
  { n: '06', title: 'Love Again' },
  { n: '07', title: 'John Wick: Chapter 4' },
  { n: '08', title: 'The Night Agent' },
  { n: '09', title: 'Fall' },
  { n: '10', title: 'Fast X' },
  { n: '11', title: 'Spider-Man: Across the Spider-Verse' },
  { n: '12', title: 'Extraction 2' },
  { n: '13', title: 'Creed III' },
  { n: '14', title: 'The Gentleman Thief' },
  { n: '15', title: 'The Brink of War' },
  { n: '16', title: 'House of the Dragon' },
];
