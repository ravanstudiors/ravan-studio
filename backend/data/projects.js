const navigationItems = [
  { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
  { label: 'Projects', icon: 'assignment', href: '/projects', active: true },
  { label: 'Blog', icon: 'edit_note', href: '/blogs' },
  { label: 'Resources', icon: 'menu_book', href: '/resources' },
  { label: 'Team', icon: 'groups', href: '/team' },
  { label: 'Services', icon: 'layers', href: '/services' },
  { label: 'Clients', icon: 'handshake', href: '/clients' },
  { label: 'Settings', icon: 'settings', href: '/settings' }
];

const tabs = ['All Projects', 'Featured', 'Archived'];

module.exports = {
  navigationItems,
  tabs
};
