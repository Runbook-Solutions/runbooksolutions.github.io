import { getPermalink, getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      href: getPermalink('/about'),
    },
    {
      text: 'Solutions',
      href: getPermalink('/solutions'),
    },
    {
      text: 'Blog',
      href: getBlogPermalink(),
    },
  ],
  actions: [{ text: 'Contact Us', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Solutions',
      links: [
        { text: 'Projects', href: getPermalink('/solutions/projects') },
        { text: 'A La Carte', href: getPermalink('/solutions/a-la-carte') },
        { text: 'Retainer', href: getPermalink('/solutions/retainer') },
        { text: 'Hourly', href: getPermalink('/solutions/hourly') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Blog', href: getBlogPermalink() },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/company/runbooksolutions' },
    { ariaLabel: 'Bluesky', icon: 'tabler:brand-bluesky', href: '#' },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/runbooksolutions' },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:contact@runbooksolutions.com' },
  ],
  footNote: `
    &copy; ${new Date().getFullYear()} Runbook Solutions LLC. All rights reserved.
  `,
};
