export const SITE_URL = 'https://bipronathsaha.vercel.app';

export const routeSeo = {
  '/': {
    title: 'Bipronath Saha | Full Stack Web Developer (React, Django, MERN)',
    description:
      'Portfolio of Bipronath Saha, a Full Stack Web Developer specializing in React, Django REST Framework, Node.js, PostgreSQL, and the MERN stack. Explore 16+ full-stack projects.',
    path: '/',
  },
  '/about': {
    title: 'About Bipronath Saha | Full Stack Web Developer & EEE Graduate',
    description:
      "Learn about Bipronath Saha's engineering journey across C/C++, embedded systems (ESP32, Arduino), Python, Django, React.js, and scalable full-stack web architecture.",
    path: '/about',
  },
  '/projects': {
    title: 'Projects | Bipronath Saha — Full Stack, MERN, Django & AI Portfolio',
    description:
      'Explore 16 production-ready projects by Bipronath Saha including MojoPizza (MERN), VoltGrid, RUM Management System, MediCare Clinic, FolioVerse, JobTrail, and EmotiSense AI.',
    path: '/projects',
  },
  '/contact': {
    title: 'Contact Bipronath Saha | Hire Full Stack Web Developer',
    description:
      'Get in touch with Bipronath Saha for full-stack React, Django, or MERN web development projects and software engineering opportunities.',
    path: '/contact',
  },
};

export function getSeoForPath(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return routeSeo[normalized] || routeSeo['/'];
}
