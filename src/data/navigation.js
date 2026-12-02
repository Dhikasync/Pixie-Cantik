/**
 * Navigation items. The Contact link stays hidden in the navbar and footer
 * until real contact details exist — enabling it is a data-only change.
 * @typedef {{ id: string, label: string, href: string, showInNav: boolean, showInFooter: boolean, primary?: boolean }} NavItem
 * @type {NavItem[]}
 */
export const navigation = [
  { id: 'about', label: 'About', href: '#about', showInNav: true, showInFooter: true },
  { id: 'services', label: 'Services', href: '#services', showInNav: true, showInFooter: true },
  { id: 'gallery', label: 'Gallery', href: '#gallery', showInNav: true, showInFooter: true },
  { id: 'contact', label: 'Contact', href: '#contact', showInNav: false, showInFooter: false },
  { id: 'booking', label: 'Book Now', href: '#booking', showInNav: true, showInFooter: true, primary: true },
]

export const sectionLinks = navigation.filter((item) => !item.primary && item.showInNav)
export const footerLinks = navigation.filter((item) => !item.primary && item.showInFooter)
export const primaryLink = navigation.find((item) => item.primary)
