const navigationItems = [
  { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
  { label: 'Projects', icon: 'assignment', href: '/projects', active: true },
  { label: 'Blog', icon: 'edit_note', href: '/blogs' },
  { label: 'Team', icon: 'groups', href: '/team' },
  { label: 'Services', icon: 'layers', href: '/services' },
  { label: 'Clients', icon: 'handshake', href: '/clients' },
  { label: 'Settings', icon: 'settings', href: '/settings' }
];

const tabs = ['All Projects', 'Featured', 'Archived'];

const seedProjects = [
  {
    category: 'Fintech Solution',
    title: 'Nexus Banking Portal',
    status: 'Live',
    statusTone: 'live',
    accentTone: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDLUUbCkYwjKjFTgO7dP3f6T6ab03MdrDJsfTMOUlbCUySiTthlVSmxIa4vONDdSud7c2hfh_G0p2TDe-xHlbrEuNkiVoAsE_TqGXHHXC-tdPImS8D7X5REM9mU2zModgOUnC7SsrVfOPVVP97migufwQ0EgrCrXT2aWkU03J4BJyiFLg2WWpTsPcSN4Zv5sADbouUnP2GbN85pTXZACfaf249bol0jK5ffiv6UBlHKhjtszQRXEnuhggGyVce8bfgY53muMlG7h-w',
    tags: ['Web Design', 'React Engine']
  },
  {
    category: 'Global Logistics',
    title: 'Vanguard Supply Chain',
    status: 'In Progress',
    statusTone: 'progress',
    accentTone: 'muted',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSBnreUCimZWAyU1sxGjblmk7PssZ83P386CNIBV1cnmRPibDkRLBpTzLbGSzPY0QWmCgvEiMIcqFzyKOziiBKr2jBRjgvXtLuu70TlbexF84ix5sBl4E723khD9amB7EVSSLmkEXXv8vHFH6uTi1hCBen_-hOC32zUCxWHjF4tkHFLWaHV_O0LUU01N-5_DhcFVm9fsrWdnQV9jXCCE6yr2KsaaHe39yqebTYZDaU93lu5r3eTmlLrfz_dXJsgLSiBfXLNOehNtY',
    tags: ['SaaS Architecture', 'API Integration']
  },
  {
    category: 'Luxury Retail',
    title: 'Ethereal Silk Boutique',
    status: 'Live',
    statusTone: 'live',
    accentTone: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCi_RxCXVftSsRx1UbPUishUT8kXK67z8IK_sibdf5V2AFvBT7GXRJgNbBNun76wqaBHvbmc99HxR-wu-Mr1ra0T2q-QWxdLIWpZk9LGCeB2Bv0ZIDKeA9BorcCKLVMc-le9p-Mxu5o-np93itsa8VJYB5GAPoTwrSL_-98SdM1AmRlH68t3yum9oKEp4mxPhVnEfjq-7jcEXGZT4IOl0Hopdf1lgEpNCNhBo6tR0cgj8OOd7DOHBPj1Wd-5e9DLMVT1EkmU1HUv7E',
    tags: ['E-Commerce', 'Branding']
  },
  {
    category: 'Real Estate Tech',
    title: 'Metropolis Interactive Map',
    status: 'Stalled',
    statusTone: 'stalled',
    accentTone: 'muted',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAVUgLxxih4VT5fL4HU8Z4vt8-2hX4KyMGDSW7Ra8tZrvByXuFnbaMI4-tiA41ehu2bo67BzKF7DhtvilT6-N4dgIN2I56ojR9NDkuCXwPVGqpJLXWTZryPT4kt0o5rF3CZ9ConQB4SkDmEvsfTKGH4erZuN5cp8oWFPRYiYphw-ddvRVugtjF9LvhrZbFtxxVQGVBO557a872DYjrHDuF2ew9vswOmGzP1wCkjI6G08SpcsMhARXSkY00rQNOPunQ-rH4XHwJfKDc',
    description:
      'A spatial product experience that turns complex neighborhood and property data into an easy-to-navigate digital map.',
    tags: ['Geo UI', 'Map Engine', 'Property Search']
  },
  {
    category: 'EdTech Platform',
    title: 'Scholar Stream',
    status: 'Live',
    statusTone: 'live',
    accentTone: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCKnOXax_CDpMVvMt8sGDZqTjAYH4YBt4nBoaig-qWptnuO_aLO4AAJodQeAU-l7Wklw2nMDrKdDapNPFjUUApc5ZoPPXQE1FQBkWVJyd6I6CALqpMGfR5kQV7we9M1PZbiiDuqZxmTy8d6L0BPKsZUM-iQcYDFv7qvgd3-1fYbouhL5ieWshk_sitnk4fQ0amHQFeT9AbXO6uO4Ru6RsyhCsm99FCfXHWmb1sSb0A4djOlXvB_7tFXSHO5ReV2S4FSikyTlpXl04',
    tags: ['Video LMS', 'Mobile App']
  },
  {
    category: 'Marketing Automation',
    title: 'Northstar Campaign Engine',
    status: 'In Progress',
    statusTone: 'progress',
    accentTone: 'muted',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    description:
      'A campaign operations workspace for planning, launching, and tracking performance across multiple channels.',
    tags: ['CRM', 'Automation', 'Analytics']
  }
];

module.exports = {
  navigationItems,
  tabs,
  seedProjects
};
