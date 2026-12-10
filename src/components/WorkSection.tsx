import { useState } from 'react';
import {
  ArrowUpRight, Lock, Check, Armchair, MapPinned, Globe2, LayoutDashboard,
  WalletCards, Coffee, Watch, Gem, Shirt, Paintbrush, UtensilsCrossed,
  ShoppingBag, Store, Factory, type LucideIcon,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Button } from '@/components/ui/button';
import hotfixErpThumb from '@/assets/portfolio-images/project-01-hotfix-erp.webp';
import fleetTrackerThumb from '@/assets/portfolio-images/project-02-fleet-tracker.webp';
import vastuWoodsThumb from '@/assets/portfolio-images/project-03-vastu-woods.webp';
import sourceSeasThumb from '@/assets/portfolio-images/project-04-sourceseas.webp';
import sourceSeasAdminThumb from '@/assets/portfolio-images/project-05-sourceseas-admin.webp';
import transactionThumb from '@/assets/portfolio-images/project-06-transaction-management.webp';
import globalCafeThumb from '@/assets/portfolio-images/project-07-global-cafe.webp';
import funkyzThumb from '@/assets/portfolio-images/project-08-funkyz-timekeepers.webp';
import sparkleThumb from '@/assets/portfolio-images/project-09-sparkle-delivery.webp';
import loomaWearThumb from '@/assets/portfolio-images/project-10-looma-wear.webp';
import inspiredWallsThumb from '@/assets/portfolio-images/project-11-inspired-walls.webp';
import evebombayThumb from '@/assets/portfolio-images/project-12-evebombay-web-feast.webp';
import keyaFashionThumb from '@/assets/portfolio-images/project-13-keya-fashion-spot.webp';
import creativeTeeThumb from '@/assets/portfolio-images/project-14-creative-tee-shop.webp';
import portfolioFallback from '@/assets/portfolio-images/project-01-hotfix-erp.webp';

const thumbnails: Record<string, string> = {
  '01': hotfixErpThumb,
  '02': fleetTrackerThumb,
  '03': vastuWoodsThumb,
  '04': sourceSeasThumb,
  '05': sourceSeasAdminThumb,
  '06': transactionThumb,
  '07': globalCafeThumb,
  '08': funkyzThumb,
  '09': sparkleThumb,
  '10': loomaWearThumb,
  '11': inspiredWallsThumb,
  '12': evebombayThumb,
  '13': keyaFashionThumb,
  '14': creativeTeeThumb,
};

type Work = {
  no: string;
  title: string;
  category: string;
  type: string;
  status: 'Live' | 'Private';
  icon: LucideIcon;
  description: string;
  highlights: string[];
  stack: string;
  features?: string[];
  href?: string;
  access?: string;
};

const works: Work[] = [
  {
    no: '01', title: 'Hotfix ERP', category: 'ERP & Workforce Management', type: 'Web Application / ERP & Web Development', status: 'Live', icon: Factory,
    description: 'Hotfix ERP is a full-stack business management system built to streamline employee management, biometric attendance, inventory, production, and daily operations. It includes role-based access, employee tracking, biometric machine integration through e-TimeOffice Cloud API, stock management, job work, challan tracking, vendor management, and business reporting. I contributed to developing the responsive React.js frontend and NestJS backend, focusing on scalable architecture, REST APIs, database management, and AI integration for intelligent business workflows.',
    highlights: ['Biometric attendance', 'Inventory & production', 'AI business workflows'], stack: 'REACT · NESTJS · AI BOT · WEB DESIGN',
    features: ['Role-based access & employee tracking', 'e-TimeOffice biometric integration', 'Stock, job work & challan tracking', 'Vendor management & business reporting'],
    href: 'https://hotfix.trucoretechnology.com/',
  },
  {
    no: '02', title: 'Fleet Tracker GPS Command Center', category: 'GPS Fleet Management', type: 'Web Application / Dashboard', status: 'Live', icon: MapPinned,
    description: 'Fleet Tracker GPS Command Center is an advanced fleet management solution designed to monitor vehicles in real-time and keep business operations moving efficiently. The platform includes comprehensive live map tracking, allowing managers to see active and inactive vehicles. Features include detailed route history playback, geofencing for automated alerts, driver performance management, and instant notifications for speed or unauthorized stops. With robust reporting and analytics, this system empowers logistics companies to make data-driven decisions.',
    highlights: ['Live map tracking', 'Route history & geofencing', 'Driver performance & alerts'], stack: 'REACT · NODE.JS · API · WEB DESIGN',
    features: ['Active and inactive vehicle tracking', 'Route playback & geofence alerts', 'Speed and unauthorized-stop notifications', 'Reporting and logistics analytics'],
    href: 'https://gps.trucoretechnology.com',
  },
  {
    no: '03', title: 'Vastu Woods', category: 'Furniture E-Commerce', type: 'Business Website / E-Commerce', status: 'Live', icon: Armchair,
    description: 'A premium furniture website designed to showcase collections, products and modern interior solutions with a clean, elegant user experience.',
    highlights: ['Product collections', 'Category browsing', 'Premium responsive UI'], stack: 'ANGULAR · E-COMMERCE · UI',
    features: ['Furniture product collections', 'Category-based browsing', 'Modern premium UI', 'Fully responsive experience'],
    href: 'https://vastu.trucoretechnology.com',
  },
  {
    no: '04', title: 'SourceSeas', category: 'Global Trade Platform', type: 'Business / Trade Platform', status: 'Live', icon: Globe2,
    description: 'A global trade platform connecting businesses, suppliers, partners and trade opportunities across multiple industries.',
    highlights: ['Trade offers', 'Partner directory', 'News & ESG'], stack: 'GLOBAL TRADE · CMS · PLATFORM',
    features: ['Global trade ecosystem & offers', 'Partner and industry categories', 'News, events and ESG initiatives', 'Platform registration flow'],
    href: 'https://sourceseas.com',
  },
  {
    no: '05', title: 'SourceSeas Admin', category: 'Administration System', type: 'Admin Dashboard', status: 'Live', icon: LayoutDashboard,
    description: 'A centralised administration dashboard for managing the SourceSeas platform, content, users, trade activities and operational data.',
    highlights: ['User & content management', 'Trade operations', 'Operational controls'], stack: 'ADMIN · CRUD · WORKFLOWS',
    features: ['Platform and content management', 'User and data management', 'Trade activity management', 'Operational controls'],
    href: 'https://admin.sourceseas.com',
  },
  {
    no: '06', title: 'Transaction Management System', category: 'FinTech / Business Management', type: 'Web Application', status: 'Private', icon: WalletCards,
    description: 'A transaction management interface that organises, monitors and manages financial and business transactions through a structured dashboard.',
    highlights: ['Transaction tracking', 'Financial dashboards', 'Structured records'], stack: 'FINTECH · CRUD · REPORTS', access: 'Preview on request',
  },
  {
    no: '07', title: 'Global Cafe Experience', category: 'Food & Hospitality', type: 'Website / Experience Platform', status: 'Live', icon: Coffee,
    description: 'A visually engaging café experience platform focused on presenting food, beverages, atmosphere and customer experience.',
    highlights: ['Menu presentation', 'Immersive content', 'Responsive experience'], stack: 'HOSPITALITY · UI · CONTENT',
    href: 'https://global-cafe-experience.lovable.app',
  },
  {
    no: '08', title: 'Funkyz Timekeepers', category: 'E-Commerce / Fashion', type: 'Product Website', status: 'Live', icon: Watch,
    description: 'A modern watch and accessories showcase designed around product presentation, collections and a premium shopping experience.',
    highlights: ['Watch collections', 'Product presentation', 'Premium storefront'], stack: 'E-COMMERCE · PRODUCTS · UI',
    href: 'https://funkyz-timekeepers-collection.lovable.app',
  },
  {
    no: '09', title: 'Sparkle Delivery Dreams', category: 'Jewellery & Watches', type: 'Business Website', status: 'Live', icon: Gem,
    description: 'A jewellery and watches storefront for Royal Novelty, presenting curated collections and direct customer inquiries.',
    highlights: ['Curated jewellery', 'Direct inquiries', 'Collection browsing'], stack: 'JEWELLERY · CATALOG · LEADS',
    href: 'https://sparkle-delivery-dreams.lovable.app',
  },
  {
    no: '10', title: 'Looma Wear', category: 'Fashion / E-Commerce', type: 'E-Commerce Website', status: 'Live', icon: Shirt,
    description: 'A contemporary fashion website showcasing clothing collections through a clean, visually focused shopping experience.',
    highlights: ['Fashion collections', 'Product discovery', 'Mobile shopping'], stack: 'FASHION · CATALOG · MOBILE',
    href: 'https://loomawear.lovable.app',
  },
  {
    no: '11', title: 'Inspired Walls', category: 'Interior Design / Home Decor', type: 'Business Website', status: 'Live', icon: Paintbrush,
    description: 'A creative interior and wall-design website showcasing decorative concepts, visual inspiration and modern wall solutions.',
    highlights: ['Wall design concepts', 'Visual inspiration', 'Service presentation'], stack: 'INTERIORS · GALLERY · SEO',
    href: 'https://inspired-walls-web.lovable.app',
  },
  {
    no: '12', title: 'Evebombay Web Feast', category: 'Cafe & Bar', type: 'Website / Experience Platform', status: 'Live', icon: UtensilsCrossed,
    description: 'A cafe and bar website for Eve Bombay, showcasing its locations, menus, photography and table reservations.',
    highlights: ['Menus & locations', 'Table reservations', 'Visual storytelling'], stack: 'HOSPITALITY · BOOKING · CMS',
    features: ['Cafe locations & menu highlights', 'Photography & table reservations', 'Bold visual storytelling', 'Mobile-first responsive layout'],
    href: 'https://evebombay-web-feast.lovable.app',
  },
  {
    no: '13', title: 'Keya Fashion Spot', category: 'Fashion / E-Commerce', type: 'E-Commerce Website', status: 'Live', icon: ShoppingBag,
    description: 'A fashion-forward e-commerce storefront for browsing collections, product details and style inspiration with a modern boutique feel.',
    highlights: ['Lookbooks', 'Product details', 'Category browsing'], stack: 'BOUTIQUE · PRODUCTS · UI',
    features: ['Product collections & lookbooks', 'Clean boutique-style UI', 'Category browsing', 'Responsive shopping experience'],
    href: 'https://keya-fashion-spot.lovable.app',
  },
  {
    no: '14', title: 'Creative Tee Shop', category: 'Fashion / Print-on-Demand', type: 'E-Commerce Website', status: 'Live', icon: Store,
    description: 'A playful t-shirt and merchandise shop showcasing creative graphics, product categories and an easy browsing-to-checkout journey.',
    highlights: ['Merchandise catalog', 'Creative collections', 'Checkout journey'], stack: 'PRINT-ON-DEMAND · SHOP · UI',
    features: ['T-shirt & merchandise catalog', 'Creative product showcases', 'Category filters', 'Streamlined store experience'],
    href: 'https://creative-tee-shop.lovable.app',
  },
];

const StatusTag = ({ work }: { work: Work }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${work.status === 'Live' ? 'border-accent/30 bg-accent/10 text-accent' : 'border-hairline bg-secondary/60 text-muted-foreground'}`}>
    {work.status === 'Live' ? <span className="h-1.5 w-1.5 rounded-full bg-accent" /> : <Lock className="h-2.5 w-2.5" />}
    {work.status}
  </span>
);

const WorkCard = ({ work, index }: { work: Work; index: number }) => {
  const Icon = work.icon;
  return (
    <article className="group grid items-center gap-8 border-t border-hairline py-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
      <div className={`min-w-0 ${index % 2 ? 'lg:order-2' : ''}`}>
        <div className={`project-poster project-poster--${Number(work.no) % 3} interactive-surface`} data-reveal={index % 2 ? 'right' : 'left'}>
          <div className="project-poster__top"><span>{work.no} / CASE STUDY</span><span>{work.status === 'Live' ? 'PRODUCTION' : 'CONFIDENTIAL'}</span></div>
          <div className="project-poster__visual">
            <img
              src={thumbnails[work.no]}
              alt={`${work.title} — ${work.category} project illustration`}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              width={1200}
              height={750}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = portfolioFallback;
              }}
            />
            <span className="project-poster__icon"><Icon className="h-6 w-6" /></span>
          </div>
          <div className="project-poster__body">
            <span className="project-poster__category">{work.category}</span>
            <span className="project-poster__title">{work.title}</span>
            <ul>{work.highlights.map(item => <li key={item}><Check className="h-3.5 w-3.5" />{item}</li>)}</ul>
          </div>
          <div className="project-poster__footer"><span>{work.stack}</span><ArrowUpRight className="h-4 w-4" /></div>
        </div>
      </div>
      <div className="min-w-0" data-reveal={index % 2 ? 'left' : 'right'} data-reveal-delay="90">
        <div className="flex items-center justify-between gap-4"><span className="eyebrow">{work.no} / {work.category}</span><StatusTag work={work} /></div>
        <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">{work.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{work.description}</p>
        {work.features && <ul className="mt-5 space-y-2">{work.features.slice(0, 3).map(feature => <li key={feature} className="flex gap-3 text-sm text-muted-foreground"><span className="text-accent">↗</span>{feature}</li>)}</ul>}
        <div className="mt-6"><span className="eyebrow">{work.type}</span></div>
        {work.href ? <Button asChild variant="outline" className="mt-5"><a href={work.href} target="_blank" rel="noopener noreferrer">Visit site <ArrowUpRight /></a></Button> : <p className="mt-5 text-sm text-muted-foreground">{work.access}</p>}
      </div>
    </article>
  );
};

const WorkSection = () => {
  const [filter, setFilter] = useState('All');
  const visible = works.filter(work => filter === 'All' || (filter === 'Applications' ? /Application|Dashboard|Platform/.test(work.type) : !/Application|Dashboard/.test(work.type)));
  return <section id="work" className="relative border-t border-hairline bg-section-bg/90 py-20 lg:py-24">
    <div className="container mx-auto px-6">
      <SectionHeading label="05 — Portfolio" title="Selected work." highlight="Real-world impact." description="Websites and applications across commerce, interiors, hospitality and enterprise operations—summarised by the problems they solve and the features they deliver." />
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Portfolio categories">
        {['All', 'Websites', 'Applications'].map(category => <Button key={category} variant={filter === category ? 'default' : 'outline'} size="sm" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</Button>)}
      </div>
      {visible.map((work, index) => <WorkCard key={work.no} work={work} index={index} />)}
    </div>
  </section>;
};
export default WorkSection;
