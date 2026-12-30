import jobTrailImg from '../assets/img/projects/JobTrail.webp';
import nexusImg from '../assets/img/projects/nexus.webp';
import emotiSenseImg from '../assets/img/projects/EmotiSence.webp';
import cipherVaultImg from '../assets/img/projects/ciphervault.webp';
import cardioSenseImg from '../assets/img/projects/cardiosense.webp';
import powerGuardImg from '../assets/img/projects/PowerGuard.webp';
import eventFlowImg from '../assets/img/projects/EventFlow.webp';
import pricePulseImg from '../assets/img/projects/PricePulse.webp';
import prismaAiImg from '../assets/img/projects/prismaAI.webp';
import nexaChatImg from '../assets/img/projects/nexachat.webp';
import lexiDeckImg from '../assets/img/projects/lexideck.webp';
import folioVerseImg from '../assets/img/projects/folioverse.webp';
import mediCareImg from '../assets/img/projects/MediCare.webp';
import rumImg from '../assets/img/projects/rum.webp';
import voltGridImg from '../assets/img/projects/voltgrid.webp';
import mojoImg from '../assets/img/projects/mojo.webp';

export const projects = [
  {
    id: 1,
    title: "JobTrail",
    description: "A comprehensive platform connecting job seekers with employers, featuring advanced tracking and management tools.",
    category: "React / Django",
    tech: ["Django Rest Framework", "React.Js", "Tailwind CSS", "Vercel", "Render"],
    githubFrontend: "https://github.com/BipronathSaha12/jobtrail-frontend",
    githubBackend: "https://github.com/BipronathSaha12/jobtrail-backend",
    liveDemo: "https://jobtrail-frontend-one.vercel.app/",
    image: jobTrailImg,
    imageWidth: 800,
    imageHeight: 713,
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-500",
    featured: false
  },
  {
    id: 2,
    title: "Nexus Explorer",
    description: "Character Intelligence Dashboard providing detailed insights and analytics for character exploration.",
    category: "React",
    tech: ["React.Js", "TailwindCSS", "Vercel"],
    github: "https://github.com/BipronathSaha12/nexus-explorer",
    liveDemo: "https://nexus-explorer-csw9.vercel.app/",
    image: nexusImg,
    imageWidth: 800,
    imageHeight: 393,
    color: "from-indigo-500/20 to-indigo-600/20",
    iconColor: "text-indigo-500",
    featured: false
  },
  {
    id: 3,
    title: "EmotiSense AI",
    description: "AI-powered system that recognizes human emotions and gestures using deep learning and computer vision.",
    category: "Python",
    tech: ["Python", "AI/ML", "OpenCV"],
    github: "https://github.com/BipronathSaha12/EmotiSense-AI",
    image: emotiSenseImg,
    imageWidth: 800,
    imageHeight: 644,
    color: "from-green-500/20 to-green-600/20",
    iconColor: "text-green-500",
    featured: true
  },
  {
    id: 4,
    title: "CipherVault — Secure File Encryption & Protection Platform",
    description: "A secure file protection application designed to encrypt and decrypt files and folders, helping users protect sensitive data through strong cryptographic techniques.",
    category: "Python",
    tech: ["Python", "Security", "AES-256"],
    github: "https://github.com/BipronathSaha12/CipherVault",
    image: cipherVaultImg,
    imageWidth: 555,
    imageHeight: 466,
    color: "from-pink-500/20 to-pink-600/20",
    iconColor: "text-pink-500",
    featured: false
  },
  {
    id: 5,
    title: "CardioSense — Portable ECG monitoring & Heart Health System",
    description: "Portable ECG monitoring device built with ESP32 that captures and visualizes real-time cardiac signals, enabling accessible heart health tracking via compact embedded hardware.",
    category: "Arduino",
    tech: ["ESP32", "IoT", "Healthcare"],
    github: "https://github.com/BipronathSaha12/CardioSense",
    image: cardioSenseImg,
    imageWidth: 701,
    imageHeight: 643,
    color: "from-red-500/20 to-red-600/20",
    iconColor: "text-red-500",
    featured: false
  },
  {
    id: 6,
    title: "PowerGuard — Smart electrical protection system",
    description: "Arduino-based AC voltage protection system that auto-disconnects loads during over/under-voltage conditions, safeguarding connected electrical equipment in real time.",
    category: "Arduino",
    tech: ["Arduino", "C++"],
    github: "https://github.com/BipronathSaha12/PowerGuard",
    image: powerGuardImg,
    imageWidth: 800,
    imageHeight: 450,
    color: "from-yellow-500/20 to-yellow-600/20",
    iconColor: "text-yellow-500",
    featured: false
  },
  {
    id: 7,
    title: "EventFlow — Event Booking & Ticket Management Platform",
    description: "A full-stack event booking platform that allows users to discover events, reserve tickets, receive booking confirmations, and manage their bookings through a centralized dashboard.",
    category: "React / Django",
    tech: ["React", "Django", "Web App"],
    github: "https://github.com/BipronathSaha12/EventFlow",
    liveDemo: "https://event-flow-ruddy.vercel.app/",
    image: eventFlowImg,
    imageWidth: 800,
    imageHeight: 362,
    color: "from-teal-500/20 to-teal-600/20",
    iconColor: "text-teal-500",
    featured: false
  },
  {
    id: 8,
    title: "PricePulse — Smart product price tracking",
    description: "A Django-based price monitoring platform that tracks product prices, detects price changes, and helps users monitor their favorite products from a centralized dashboard.",
    category: "Python",
    tech: ["Django", "Web Scraping"],
    github: "https://github.com/BipronathSaha12/PricePulse",
    image: pricePulseImg,
    imageWidth: 800,
    imageHeight: 396,
    color: "from-orange-500/20 to-orange-600/20",
    iconColor: "text-orange-500",
    featured: false
  },
  {
    id: 9,
    title: "Prisma-AI",
    description: "A full-stack web application built with React and Django, featuring seamless integration with PostgreSQL, styled with Tailwind CSS, and deployed on Render and Vercel.",
    category: "React / Django",
    tech: ["React.JS", "Django", "Tailwind CSS", "PostgreSQL", "Render", "Vercel"],
    github: "https://github.com/BipronathSaha12/prisma-ai",
    liveDemo: "https://prisma-ai-one.vercel.app/",
    image: prismaAiImg,
    imageWidth: 800,
    imageHeight: 362,
    color: "from-purple-500/20 to-purple-600/20",
    iconColor: "text-purple-500",
    featured: false
  },
  {
    id: 10,
    title: "NexaChat",
    description: "An LLM powered chatbox.",
    category: "React / Django",
    tech: ["React.Js", "Django", "Tailwind CSS", "PostgreSQL", "Vercel", "Render"],
    github: "https://github.com/BipronathSaha12/nexachat",
    liveDemo: "https://nexachat-zeta.vercel.app/",
    image: nexaChatImg,
    imageWidth: 800,
    imageHeight: 362,
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-500",
    featured: false
  },
  {
    id: 11,
    title: "LexiDeck",
    description: "A full-stack web application built with React and Django, using PostgreSQL and styled with Tailwind CSS.",
    category: "React / Django",
    tech: ["React.Js", "Django", "Tailwind CSS", "PostgreSQL", "Vercel", "Render"],
    githubFrontend: "https://github.com/BipronathSaha12/lexideck-frontend",
    githubBackend: "https://github.com/BipronathSaha12/lexideck-backend",
    liveDemo: "https://lexideck-frontend.vercel.app/",
    image: lexiDeckImg,
    imageWidth: 800,
    imageHeight: 367,
    color: "from-emerald-500/20 to-emerald-600/20",
    iconColor: "text-emerald-500",
    featured: false
  },
  {
    id: 12,
    title: "FolioVerse",
    description: "An enterprise-grade Book Store Management System & REST API with 4-layer defense-in-depth security, RBAC, and MFS payment gateway simulation.",
    category: "React / Django",
    tech: ["React", "Django REST Framework", "Tailwind CSS", "PostgreSQL", "Vercel", "Render"],
    github: "https://github.com/BipronathSaha12/FolioVerse",
    liveDemo: "https://folio-verse-three.vercel.app/",
    image: folioVerseImg,
    imageWidth: 800,
    imageHeight: 389,
    color: "from-indigo-500/20 to-purple-600/20",
    iconColor: "text-indigo-500",
    featured: true
  },
  {
    id: 13,
    title: "MediCare Clinic",
    description: "A high-performance hospital reception and clinical scheduling dashboard featuring real-time physician triage, synchronized appointment booking, and live KPI analytics.",
    category: "React",
    tech: ["React 19", "Vite", "Tailwind CSS", "Vercel"],
    github: "https://github.com/BipronathSaha12/MediCare-Clinic",
    liveDemo: "https://medi-care-clinic-eight.vercel.app/",
    image: mediCareImg,
    imageWidth: 800,
    imageHeight: 361,
    color: "from-teal-500/20 to-emerald-600/20",
    iconColor: "text-teal-500",
    featured: true
  },
  {
    id: 14,
    title: "RUM Management System",
    description: "An enterprise-grade hospital management web application featuring multi-role portals (Patient, Doctor, Admin), live appointment scheduling, and SSLCommerz payment integration.",
    category: "React / Django",
    tech: ["React", "Django REST Framework", "Tailwind CSS", "PostgreSQL", "SSLCommerz", "Vercel", "Render"],
    github: "https://github.com/BipronathSaha12/rum-management-system",
    liveDemo: "https://rum-management-system-jbjq.vercel.app/",
    image: rumImg,
    imageWidth: 800,
    imageHeight: 372,
    color: "from-sky-500/20 to-blue-600/20",
    iconColor: "text-sky-500",
    featured: true
  },
  {
    id: 15,
    title: "VoltGrid",
    description: "A full-stack electronics and hardware e-commerce platform built with Django 5, React 18, and PostgreSQL. Features server-side price enforcement, atomic inventory locking, idempotent Stripe webhook fulfillment, persistent cart history, and downloadable payment slips.",
    category: "React / Django",
    tech: ["React", "Django REST Framework", "Tailwind CSS", "PostgreSQL", "Stripe", "Vercel", "Render"],
    github: "https://github.com/BipronathSaha12/voltgrid",
    liveDemo: "https://voltgrid-murex.vercel.app/",
    image: voltGridImg,
    imageWidth: 800,
    imageHeight: 404,
    color: "from-sky-500/20 to-blue-600/20",
    iconColor: "text-sky-500",
    featured: true
  },
  {
    id: 16,
    title: "MojoPizza",
    description: "A full-stack MERN Stack pizza delivery and kitchen inventory web application featuring a 4-step custom pizza builder, Stripe checkout with atomic stock locking, Socket.io live order tracking, and an admin portal.",
    category: "MERN / React",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "Stripe", "Socket.io"],
    github: "https://github.com/BipronathSaha12/mojopizza",
    liveDemo: "https://mojopizza.vercel.app/",
    image: mojoImg,
    imageWidth: 800,
    imageHeight: 363,
    color: "from-orange-500/20 to-red-600/20",
    iconColor: "text-orange-500",
    featured: true
  }
];
