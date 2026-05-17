export interface Service {
  id: string;
  icon: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  featuresEn: string[];
  featuresId: string[];
  ctaLabelEn: string;
  ctaLabelId: string;
  ctaUrl: string;
  sortOrder: number;
  highlight?: boolean;
}

export const services: Service[] = [
  {
    id: 'digital-marketing',
    icon: '📈',
    titleEn: 'Digital Marketing',
    titleId: 'Digital Marketing',
    descriptionEn: 'Data-driven digital marketing strategies that drive real results. From SEO to paid ads, I help businesses grow their online presence.',
    descriptionId: 'Strategi pemasaran digital berbasis data yang menghasilkan hasil nyata. Dari SEO hingga iklan berbayar, saya membantu bisnis Anda tumbuh secara online.',
    featuresEn: ['SEO Strategy & Optimization', 'Google Ads & Meta Ads', 'Content Marketing', 'Email Marketing', 'Analytics & Reporting'],
    featuresId: ['Strategi & Optimasi SEO', 'Google Ads & Meta Ads', 'Konten Marketing', 'Email Marketing', 'Analitik & Pelaporan'],
    ctaLabelEn: 'Start Growing',
    ctaLabelId: 'Mulai Berkembang',
    ctaUrl: '/contact',
    sortOrder: 1,
    highlight: false,
  },
  {
    id: 'web-development',
    icon: '🌐',
    titleEn: 'Web Development',
    titleId: 'Pengembangan Web',
    descriptionEn: 'Fast, modern, and scalable websites built with the latest technologies. From simple landing pages to complex web applications.',
    descriptionId: 'Website cepat, modern, dan skalabel yang dibangun dengan teknologi terkini. Dari landing page sederhana hingga aplikasi web kompleks.',
    featuresEn: ['Custom Website Development', 'Next.js / Astro / React', 'WordPress Development', 'Performance Optimization', 'SEO-Friendly Structure'],
    featuresId: ['Pengembangan Website Kustom', 'Next.js / Astro / React', 'Pengembangan WordPress', 'Optimasi Performa', 'Struktur SEO-Friendly'],
    ctaLabelEn: 'Build My Website',
    ctaLabelId: 'Bangun Website Saya',
    ctaUrl: '/contact',
    sortOrder: 2,
    highlight: true,
  },
  {
    id: 'odoo-implementation',
    icon: '⚙️',
    titleEn: 'Odoo Implementation',
    titleId: 'Implementasi Odoo',
    descriptionEn: 'Full-cycle Odoo ERP implementation for businesses of all sizes. From requirements gathering to deployment and training.',
    descriptionId: 'Implementasi Odoo ERP siklus penuh untuk bisnis dari semua ukuran. Dari pengumpulan kebutuhan hingga deployment dan pelatihan.',
    featuresEn: ['Odoo Setup & Configuration', 'Module Customization', 'Data Migration', 'Staff Training', 'Ongoing Support'],
    featuresId: ['Setup & Konfigurasi Odoo', 'Kustomisasi Modul', 'Migrasi Data', 'Pelatihan Staff', 'Dukungan Berkelanjutan'],
    ctaLabelEn: 'Implement Odoo',
    ctaLabelId: 'Implementasi Odoo',
    ctaUrl: '/contact',
    sortOrder: 3,
    highlight: false,
  },
  {
    id: 'seo-audit',
    icon: '🔍',
    titleEn: 'SEO Audit & Strategy',
    titleId: 'Audit & Strategi SEO',
    descriptionEn: 'Comprehensive SEO audits that uncover opportunities to rank higher. Get actionable insights and a clear roadmap.',
    descriptionId: 'Audit SEO komprehensif yang mengungkap peluang untuk peringkat lebih tinggi. Dapatkan wawasan yang dapat ditindaklanjuti dan peta jalan yang jelas.',
    featuresEn: ['Technical SEO Audit', 'Keyword Research', 'Competitor Analysis', 'Link Building Strategy', 'Monthly Reporting'],
    featuresId: ['Audit SEO Teknis', 'Riset Kata Kunci', 'Analisis Kompetitor', 'Strategi Link Building', 'Laporan Bulanan'],
    ctaLabelEn: 'Get Audit',
    ctaLabelId: 'Dapatkan Audit',
    ctaUrl: '/contact',
    sortOrder: 4,
    highlight: false,
  },
];
