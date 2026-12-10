import { ArrowUpRight, Bot, Check, CloudCog, Code2, LayoutDashboard, Search, WandSparkles, Workflow } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Button } from '@/components/ui/button';

const services = [
  {
    no: '01',
    title: 'Web Development',
    icon: Code2,
    description: 'Fast, responsive websites built around your business goals, content and customers.',
    deliverables: ['Angular and React development', 'NestJS / Express.js backends', 'Responsive, accessible interfaces'],
    stack: 'ANGULAR · REACT · NODE.JS',
  },
  {
    no: '02',
    title: 'AI Integration',
    icon: Bot,
    description: 'Useful AI features that fit real workflows instead of adding complexity for its own sake.',
    deliverables: ['AI chat and content assistants', 'Workflow and support automation', 'OpenAI / Claude API integration'],
    stack: 'AI APIS · AUTOMATION · GHL',
  },
  {
    no: '03',
    title: 'Web Applications',
    icon: LayoutDashboard,
    description: 'Structured applications for operations, data and teams—from idea to production.',
    deliverables: ['Dashboards, CRM and inventory', 'Role-based workflows and CRUD', 'Real-time data with WebSockets'],
    stack: 'TYPESCRIPT · RXJS · WEBSOCKETS',
  },
  {
    no: '04',
    title: 'SEO Optimization',
    icon: Search,
    description: 'A stronger technical foundation so search engines and customers can understand your site.',
    deliverables: ['Metadata and semantic structure', 'Performance and indexing checks', 'Sitemap and search visibility'],
    stack: 'TECHNICAL SEO · PERFORMANCE',
  },
  {
    no: '05',
    title: 'Website Redesign',
    icon: WandSparkles,
    description: 'Turn an outdated website into a clearer, faster and more credible digital experience.',
    deliverables: ['Modern UI and content hierarchy', 'Mobile and accessibility improvements', 'Conversion-focused user journeys'],
    stack: 'UI SYSTEMS · UX · RESPONSIVE',
  },
  {
    no: '06',
    title: 'SaaS Development',
    icon: CloudCog,
    description: 'Plan and build subscription-ready software products with a clear path from MVP to growth.',
    deliverables: ['MVP and product architecture', 'Authentication, roles and dashboards', 'APIs, integrations and scalable data flows'],
    stack: 'SAAS · MVP · CLOUD',
  },
  {
    no: '07',
    title: 'ERP & CRM Solutions',
    icon: Workflow,
    description: 'Custom business systems that bring customers, sales, inventory and daily operations together.',
    deliverables: ['Lead and customer pipelines', 'Inventory and operations workflows', 'Reports, permissions and automation'],
    stack: 'ERP · CRM · AUTOMATION',
  },
];

const ServicesSection = () => (
  <section id="services" className="relative border-b border-hairline bg-section-bg/85 py-24 lg:py-32">
    <div className="container mx-auto px-6">
      <SectionHeading
        label="02 — Services"
        title="From first sketch to"
        highlight="production."
        description="Websites, SaaS products, AI features and business systems in one focused full-stack workflow. Every service is shaped around what your users and team actually need."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <article key={service.title} data-reveal={['left', 'up', 'right'][index % 3]} data-reveal-delay={(index % 3) * 80} className={`service-card interactive-surface ${index > 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="service-card__icon"><Icon className="h-5 w-5" /></span>
                <span className="font-mono text-xs text-muted-foreground">/{service.no}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              <ul className="mt-6 space-y-2.5">
                {service.deliverables.map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-hairline pt-4 font-mono text-[10px] tracking-wide text-primary">{service.stack}</div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-xl border border-primary/20 bg-primary/[0.06] p-7 sm:flex-row sm:items-center lg:p-8">
        <div>
          <span className="eyebrow">Have a different requirement?</span>
          <h3 className="mt-2 text-xl font-semibold">Let’s scope the right solution together.</h3>
          <p className="mt-2 text-sm text-muted-foreground">Share your idea, current website or workflow problem. I’ll help identify the next practical step.</p>
        </div>
        <Button className="group shrink-0" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
          Discuss your project <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Button>
      </div>
    </div>
  </section>
);

export default ServicesSection;
