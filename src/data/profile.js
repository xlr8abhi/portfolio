// Edit this file to personalize your entire portfolio in one place.
// Empty strings are hidden on the page.

export const profile = {
  name: 'Abhishek',
  handle: 'xlr8abhi',
  role: 'Software Developer',
  location: 'India',
  headline: 'I build data pipelines and fast, focused software.',
  summary:
    'By day I extract structured data at scale. On my own time I build native tools, Android apps and browser extensions.',
  email: '',
  links: {
    github: 'https://github.com/xlr8abhi',
    linkedin: '', // Add your full profile URL to show the LinkedIn link
  },
  work: {
    title: 'Software Developer, Data Extraction',
    description:
      'I build large-scale store-locator and point-of-interest data pipelines in Node.js and Python: parsing REST APIs and HTML into consistent JSON, with retries, backoff and strict data-quality rules.',
  },
  sift: {
    title: 'sift',
    kind: 'Open source · Linux',
    headline: 'A native API client that stays out of your way.',
    description:
      'Written in C++20 with Qt 6 Widgets. No accounts and no telemetry, with cURL import and export and more than 60 NvChad themes.',
    stats: [
      { value: '~10 ms', label: 'to launch' },
      { value: '~35 MB', label: 'RAM at idle' },
      { value: '60+', label: 'themes' },
    ],
    tags: ['C++20', 'Qt 6', 'CMake', 'Linux'],
    image: {
      src: '/shots/sift.webp',
      width: 1184,
      height: 782,
      alt: 'sift showing request history beside a POST request and a search inside its JSON response',
    },
    links: [{ label: 'Source on GitHub', href: 'https://github.com/xlr8abhi/sift' }],
  },
  mobile: [
    {
      title: 'Money Manager',
      kind: 'Android app · Google Play',
      description:
        'Tracks money lent and borrowed, person by person. It works offline, with no sign-in or account.',
      tags: ['Android', 'Offline-first'],
      tint: 'bg-[#f3e6dd]',
      images: [
        { src: '/shots/money-offline.webp', alt: 'Money Manager welcome screen, shown as working offline' },
        { src: '/shots/money-people.webp', alt: 'Money Manager list of people with net balance' },
      ],
      links: [
        {
          label: 'View on Google Play',
          href: 'https://play.google.com/store/apps/details?id=com.rlogixx.moneymanager',
        },
      ],
    },
    {
      title: 'PocketChat for WhatsApp Web',
      kind: 'Firefox for Android · Mozilla Add-ons',
      description:
        'Reshapes WhatsApp Web into a one-handed phone layout, with a bottom bar, avatar quick preview and camera switching.',
      tags: ['JavaScript', 'CSS', 'WebExtensions'],
      tint: 'bg-[#dfeee4]',
      images: [
        { src: '/shots/pocketchat-chats.webp', alt: 'PocketChat chat list with a bottom navigation bar' },
        { src: '/shots/pocketchat-settings.webp', alt: 'PocketChat settings screen' },
      ],
      links: [
        {
          label: 'View on Mozilla Add-ons',
          href: 'https://addons.mozilla.org/en-US/firefox/addon/pocketchat-for-whatsapp-web/',
        },
        { label: 'Source', href: 'https://github.com/xlr8abhi/whatsapp-web-mobile' },
      ],
    },
  ],
  patches: {
    title: 'YouTube one-handed patches',
    kind: 'Android · Custom ReVanced patches',
    description:
      'Custom patches that rework YouTube for one-handed use: the player sits at the bottom within thumb reach, with clip recording, floating search and video-only recommendations.',
    tags: ['Kotlin', 'Java', 'Android'],
    href: 'https://github.com/xlr8abhi/youtube',
    images: [
      { src: '/shots/yt-bottom-player.jpg', alt: 'Video player at the bottom of the watch page', caption: 'Bottom player' },
      { src: '/shots/yt-comments.jpg', alt: 'Comments opened above the bottom player', caption: 'Comments' },
      { src: '/shots/yt-clip-recording.jpg', alt: 'Clip recording in progress on the player', caption: 'Clip recording' },
      { src: '/shots/yt-search-results.jpg', alt: 'Search results with a floating search button', caption: 'Floating search' },
      { src: '/shots/yt-library-search.jpg', alt: 'Library page with a floating search button', caption: 'Library search' },
    ],
  },
  skills: [
    { group: 'Languages', items: ['JavaScript', 'Python', 'C++20', 'Kotlin', 'Java', 'HTML / CSS'] },
    { group: 'Data extraction', items: ['Playwright', 'BeautifulSoup', 'Axios', 'Requests', 'REST APIs', 'JSON'] },
    { group: 'Applications', items: ['Node.js', 'React', 'Qt 6', 'Android', 'WebExtensions', 'Tailwind CSS'] },
    { group: 'Tooling', items: ['Linux', 'Git', 'CMake', 'Vite'] },
  ],
  about:
    'I started programming in class 10th and learned by building small utilities, reading documentation and fixing what broke. That habit still shapes how I work: I care about performance, reliable data and interfaces that are comfortable to use.',
};
