import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import profilePhoto from '@/assets/portfolio-images/profile-tarun-dodiya.jpg';

const stats = [
  { value: '6+', label: 'Years of experience' },
  { value: '10+', label: 'Production applications' },
  { value: '10+', label: 'Core technologies' },
  { value: '3', label: 'Independent products' },
];

const socials = [
  { href: 'https://github.com/Tarundodiya101', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/dodiya-tarun-738462274', icon: Linkedin, label: 'LinkedIn' },
  { href: 'mailto:tarundodiya101@gmail.com', icon: Mail, label: 'Email' },
];

const HeroSection = () => {
  const portraitRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const tiltPortrait = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = portraitRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
    element.style.setProperty('--tilt-y', `${(x * 7).toFixed(2)}deg`);
  };

  const resetPortrait = () => {
    portraitRef.current?.style.setProperty('--tilt-x', '0deg');
    portraitRef.current?.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-12 lg:pt-32 lg:pb-16">
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-in-up">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-card/70 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
              <span className="eyebrow text-foreground/80">Available for new work</span>
            </div>

            <h1 className="text-[2.75rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Tarun Dodiya<span className="text-primary">.</span>
              <br />
              <span className="text-3xl font-medium text-muted-foreground sm:text-4xl lg:text-5xl">Full Stack Engineer</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I'm Tarun Dodiya — 6+ years building production-grade applications end to end,
              from Angular and React interfaces to NestJS, Express.js and AI integrations.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => scrollTo('projects')} className="group">
                View my work
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollTo('contact')}>
                Get in touch
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="rounded-xl border border-hairline bg-card/60 p-3 text-muted-foreground transition-smooth hover:-translate-y-1 hover:border-primary/40 hover:text-primary hover:shadow-glow"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[330px] lg:mx-0 lg:ml-auto">
            <div
              ref={portraitRef}
              className="dev-profile-stage interactive-surface"
              data-reveal="right"
              onPointerMove={tiltPortrait}
              onPointerLeave={resetPortrait}
            >
              <div className="dev-profile-stage__layer dev-profile-stage__layer--one" />
              <div className="dev-profile-stage__layer dev-profile-stage__layer--two" />
              <div className="dev-profile">
                <div className="dev-profile__toolbar">
                  <span className="dev-profile__dots"><i /><i /><i /></span>
                  <span>td — portfolio</span>
                  <b>TS</b>
                </div>
                <div className="dev-profile__tabs"><span>profile.tsx</span><span>README.md</span></div>
                <div className="dev-profile__body">
                  <div className="dev-profile__gutter" aria-hidden="true">{['01', '02', '03', '04', '05', '06'].map(line => <span key={line}>{line}</span>)}</div>
                  <img
                    src={profilePhoto}
                    alt="Tarun Dodiya in a black suit"
                    className="dev-profile__image"
                    width={770}
                    height={1000}
                  />
                  <div className="dev-profile__glint" />
                  <div className="dev-profile__code-label"><span>export default</span> Tarun;</div>
                </div>
                <div className="dev-profile__terminal"><span>$ whoami</span><strong>full-stack-engineer</strong></div>
                <div className="dev-profile__status"><span><i /> main*</span><span>TypeScript · UTF-8</span></div>
              </div>
              <div className="dev-profile-chip dev-profile-chip--angular">&lt;Angular /&gt;</div>
              <div className="dev-profile-chip dev-profile-chip--react">&lt;React /&gt;</div>
              <div className="dev-profile-chip dev-profile-chip--node">nest:ready</div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} data-reveal="pop" data-reveal-delay={stats.indexOf(stat) * 70} className="stat-cell bg-card/70 px-6 py-7 backdrop-blur-sm">
              <div className="font-mono text-3xl font-semibold text-foreground md:text-4xl">
                {stat.value}
              </div>
              <div className="eyebrow mt-2 leading-relaxed">{stat.label}</div>
            </div>
          ))}
        </div>

        <Button variant="ghost"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to about section"
          className="mx-auto mt-8 flex items-center gap-2 text-muted-foreground transition-smooth hover:text-primary"
        >
          <span className="eyebrow">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </Button>
      </div>
      <div className="tech-marquee mt-10">
        <div className="tech-marquee__track">
          {[0, 1].map(copy => <div className="tech-marquee__set" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {['Angular', 'React.js', 'NestJS', 'Express.js', 'TypeScript', 'AI Integration', 'RxJS', 'Node.js'].map(skill => <span key={skill}>{skill} <span className="ml-8 text-accent">✦</span></span>)}
          </div>)}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
