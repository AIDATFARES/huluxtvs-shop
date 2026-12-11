import { devices } from './devices';

/**
 * Install guides, one per supported device. The steps stay app-neutral: the
 * HuluxTV team says which login type applies (Xtream Codes, M3U link or MAG portal)
 * and which player suits each customer's hardware.
 */

const loginStep = {
  title: 'Enter your login details',
  body: 'Use the [login type](/support/getting-started/#login-details) we sent: Xtream Codes (server address, username, password) or an M3U link. Type it in by hand, unhurried. Logins are case-sensitive, and one extra space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the list load, then pick favourites',
  body: 'The first sign-in downloads the channel list and the guide, which can take a minute or two. Open a group, play a channel and star the ones you use daily so they sit at the top.',
};

const sharedRequirements = [
  'A live HuluxTV plan or free trial, with the login sent to you on WhatsApp',
  'A stable internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details instead of pasting them. Check capital letters, zero versus the letter O, and that the server address begins with “http://” and carries its port number. Still rejected? Send a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or buffer',
    a: 'Restart the device and the router, move to a cable if you can and pause big downloads. Also confirm you are within the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers each check.',
  },
  {
    q: 'The programme guide is empty',
    a: 'Guide data may arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick can turn nearly any HDMI television into a HuluxTV screen. Download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and the channel list is waiting every time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen move to Find and choose Search. Alternatively hold the microphone button and say the name of the player our team gave you.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait for the button to read Open. Unsure which player to pick? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes on its own', a: 'Go to Settings, Applications, Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A nearly full stick is a common cause, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all install players straight from Google Play. After sign-in it feels like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV open the Apps tab and pick Search for apps. On older Android TV models, open the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its first screen', a: 'Open Settings, Apps, select the player and clear its cache and storage. Restart via Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and carry a few IPTV players in their store. Some accept your HuluxTV login on the TV; others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address rather than a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) to have it checked.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists differ by country and model year. Ask for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a spare HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player there and HuluxTV plays on the set itself, with no extra box. The routine closely matches the one for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Enter the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (just called Apps on some models).' },
      { title: 'Get the player', body: 'Search for the player we recommended, select Install and open it from the home bar when finished.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website along with your playlist. Otherwise type your login directly on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired lines run steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, HuluxTV plays in an App Store player driven by the Siri Remote, one of the tidiest living-room setups. Other devices are covered in the [install guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we named, select Get and open it once it has downloaded.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings, System, Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They read HuluxTV from a portal that knows the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-details) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box choose Settings, System settings, Servers, Portals.' },
      { title: 'Type in the portal', body: 'Name Portal 1 “HuluxTV”, enter the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list appears as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login help](/support/getting-started/#login-details) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, HuluxTV travels with your iPhone or iPad: the kitchen, the garden, a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and let the player use data. Live TV uses plenty, so see the [buffering guide](/blog/fix-iptv-buffering/) for ways to cut it down.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so HuluxTV can follow you anywhere with a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is nearly identical.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel and then stops', a: 'Open View, Playlist (Ctrl + L) to list every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch HuluxTV in a native Mac App Store player or open the playlist in VLC, much like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player should I use on ${d.short}?`,
          a: 'Player apps come and go, so the [HuluxTV team](/contact/) names one that currently works well on your exact model. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is one plan enough for ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many may stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
