export type Locale = 'en' | 'fa' | 'tr';

export interface Translations {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSub: string;
  downloadCv: string;
  exploreResearch: string;
  contactMe: string;
  nav: {
    home: string;
    about: string;
    academic: string;
    research: string;
    publications: string;
    projects: string;
    experience: string;
    skills: string;
    blog: string;
    gallery: string;
    cv: string;
    contact: string;
  };
  tracks: {
    academic: string;
    industry: string;
  };
  dir: 'ltr' | 'rtl';
}

export const i18nContent: Record<Locale, Translations> = {
  en: {
    name: 'ZOHREH AMIRI SARDARI',
    tagline: 'Ph.D. Researcher | Business Analytics',
    heroHeadline: 'Business Administration Researcher | Business Analytics | AI in Business | Marketing & Innovation',
    heroSub: 'Exploring the intersection of business management, data analytics, artificial intelligence, and innovation through research-driven and evidence-based approaches.',
    downloadCv: 'Download Academic CV (PDF)',
    exploreResearch: 'Explore Research',
    contactMe: 'Contact',
    nav: {
      home: 'Home',
      about: 'About',
      academic: 'Academic Profile',
      research: 'Research',
      publications: 'Publications',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      blog: 'Blog',
      gallery: 'Media',
      cv: 'CV',
      contact: 'Contact',
    },
    tracks: {
      academic: 'Academic',
      industry: 'Industry & Analytics',
    },
    dir: 'ltr',
  },
  fa: {
    name: 'زهره امیری سرداری',
    tagline: 'پژوهشگر دوره دکتری | تحلیل داده‌های کسب و کار',
    heroHeadline: 'پژوهشگر مدیریت بازرگانی | تحلیل کسب و کار | هوش مصنوعی در مدیریت | بازاریابی و نوآوری',
    heroSub: 'بررسی پیوند میان دانش مدیریت، تحلیل‌های داده‌محور، هوش مصنوعی نوظهور و تصمیم‌گیری مبتنی بر شواهد علمی.',
    downloadCv: 'دانلود رزومه علمی (PDF)',
    exploreResearch: 'مشاهده پژوهش‌ها',
    contactMe: 'تماس و ارتباط',
    nav: {
      home: 'صفحه اصلی',
      about: 'درباره من',
      academic: 'سوابق دانشگاهی',
      research: 'پژوهش‌ها',
      publications: 'مقالات علمی',
      projects: 'پروژه‌ها',
      experience: 'سوابق کاری و تدریس',
      skills: 'مهارت‌ها',
      blog: 'یادداشت‌ها',
      gallery: 'گالری تصاویر',
      cv: 'رزومه',
      contact: 'ارتباط علمی',
    },
    tracks: {
      academic: 'بخش آکادمیک',
      industry: 'صنعت و تحلیل داده',
    },
    dir: 'rtl',
  },
  tr: {
    name: 'ZOHREH AMIRI SARDARI',
    tagline: 'Doktora Araştırmacısı | İş Analitiği',
    heroHeadline: 'İşletme Araştırmacısı | İş Analitiği | İş Dünyasında Yapay Zeka | Pazarlama ve İnovasyon',
    heroSub: 'İşletme yönetimi, veri analitiği, yapay zeka teknolojileri ve inovasyonun kesişimini kanıta dayalı akademik yaklaşımlarla incelemektedir.',
    downloadCv: 'Akademik CV İndir (PDF)',
    exploreResearch: 'Araştırmaları İncele',
    contactMe: 'İletişim',
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkında',
      academic: 'Akademik Profil',
      research: 'Araştırma',
      publications: 'Yayınlar',
      projects: 'Projeler',
      experience: 'Deneyim',
      skills: 'Yetenekler',
      blog: 'Blog',
      gallery: 'Medya',
      cv: 'Özgeçmiş',
      contact: 'İletişim',
    },
    tracks: {
      academic: 'Akademik',
      industry: 'Sektör ve Analitik',
    },
    dir: 'ltr',
  },
};
