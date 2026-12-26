import { Link } from 'react-router-dom';
import AccordionGallery from '../components/AccordionGallery';
import { DotMatrixHero } from '../components/DotMatrixHero';
import { routes } from '../config/routes';
import { ArrowRight, ArrowUpRight } from '../components/Icons';
import { site } from '../config/site';
import { differentiators } from '../data/differentiators';
import { principles } from '../data/principles';
import { projects } from '../data/projects';
import { pageSeo } from '../data/seo';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

const projectImages: Record<string, string> = {
  'nek-forge': 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
  'nek-studiodeck': 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=80',
  'nek-controldeck': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
  'nek-performance-os': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  'nek-smart-device-control': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  'gokush-photography': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
};

const capabilities = [
  {
    index: '01',
    title: 'Digital Presence',
    description:
      'Websites and digital identities shaped with precision, clarity and a distinct point of view.',
  },
  {
    index: '02',
    title: 'Custom Systems',
    description:
      'Purpose-built applications and software designed around the way people actually work.',
  },
  {
    index: '03',
    title: 'Intelligent Automation',
    description:
      'Smarter workflows that remove repetition and turn daily friction into possibility.',
  },
  {
    index: '04',
    title: 'Creative Technology',
    description:
      'Expressive digital experiences where engineering discipline meets considered craft.',
  },
];

export function Home() {
  usePageMeta(pageSeo[routes.home]);
  useReveal();

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <DotMatrixHero />
        <div className="hero__main">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Independent Digital Technology Studio
            </p>
            <h1 id="hero-heading" className="hero__title">
              <span>IDEAS INTO </span>
              <span className="hero__title-mute">INTELLIGENCE.</span>
            </h1>
            <p className="hero__description">{site.description}</p>
            <div className="hero__actions">
              <a className="btn" href="#selected-work">
                Explore our work
                <ArrowUpRight />
              </a>
              <Link className="btn btn--ghost" to={routes.contact}>
                Start a project
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <span className="mono">01 / Studio</span>
            <span className="mono">Independent</span>
          </div>
          <div className="hero__meta-item">
            <span className="mono">02 / Focus</span>
            <span className="mono">Web · Systems · Automation</span>
          </div>
          <div className="hero__meta-item">
            <span className="mono">03 / Standard</span>
            <span className="mono">Purpose before technology</span>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="intro-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              01 / Studio Introduction
            </p>
            <div>
              <h2 id="intro-heading" className="section-head__title reveal">
                A studio built for what comes next.
              </h2>
              <p className="section-head__note reveal">
                NEk LABS is an independent digital technology studio working at the
                intersection of engineering, intelligent systems and considered design.
              </p>
            </div>
          </div>

          <div className="intro__grid">
            <p className="intro__statement reveal">
              We turn <em>ambitious ideas</em> into digital experiences, software
              solutions and systems that earn their place.
            </p>
            <div className="intro__body reveal">
              <p>
                We are not a conventional website agency. We work as an independent
                studio — shaping digital experiences, engineering software solutions
                and building intelligent systems that make everyday work simpler and
                more capable.
              </p>
              <p>
                Automation, applied intelligence and creative technology are tools we
                use with restraint. Every engagement starts with the real problem,
                then moves towards a clear, dependable solution built to last.
              </p>
              <div className="intro__list">
                <div className="intro__list-row">
                  <span>Discipline</span>
                  <span>Engineering &amp; Design</span>
                </div>
                <div className="intro__list-row">
                  <span>Focus</span>
                  <span>Experiences · Systems · Automation</span>
                </div>
                <div className="intro__list-row">
                  <span>Approach</span>
                  <span>Purpose Before Technology</span>
                </div>
              </div>
              <Link className="text-link" to="/about" style={{ alignSelf: 'flex-start' }}>
                About the studio
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="what-we-do-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              02 / What We Do
            </p>
            <div>
              <h2 id="what-we-do-heading" className="section-head__title reveal">
                Capabilities with purpose.
              </h2>
              <p className="section-head__note reveal">
                From a considered digital presence to custom systems and intelligent
                automation — built with clarity from first principle to final detail.
              </p>
            </div>
          </div>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <Link className="capability reveal" to="/services" key={item.index}>
                <div className="capability__top">
                  <span className="mono">{item.index}</span>
                  <span className="mono">Capability</span>
                </div>
                <div>
                  <h3 className="capability__title">{item.title}</h3>
                  <p className="capability__desc">{item.description}</p>
                </div>
                <ArrowUpRight className="capability__arrow" />
              </Link>
            ))}
          </div>

          <div className="section-foot reveal">
            <Link className="text-link" to="/services">
              View all seven services
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="selected-work" aria-labelledby="selected-work-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              03 / Selected Work
            </p>
            <div>
              <h2 id="selected-work-heading" className="section-head__title reveal">
                Built in the open.
              </h2>
              <p className="section-head__note reveal">
                Studio initiatives, prototypes and client work — each with its own
                stage and purpose. Select an entry to read more.
              </p>
            </div>
          </div>

          <div className="reveal">
            <AccordionGallery
              items={projects.map((project) => ({
                image: projectImages[project.slug],
                label: `${project.index} / ${project.name}`,
                link: routes.work(project.slug),
                alt: `${project.name} — ${project.category}`,
              }))}
              defaultIndex={0}
              expandRatio={0.52}
              trigger="hover"
              overlayColor="#0b0b0c"
              accentColor="#ffffff"
              textColor="#ffffff"
              height={460}
              gap={10}
              radius={12}
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              06 / The Difference
            </p>
            <div>
              <h2 id="why-heading" className="section-head__title reveal">
                NOT JUST BUILT TO DELIVER. BUILT TO THINK DIFFERENTLY.
              </h2>
              <p className="section-head__note reveal">
                NEK LABS approaches every challenge with independent thinking,
                purposeful engineering and a mindset focused on creating meaningful
                digital solutions.
              </p>
            </div>
          </div>

          <div className="why-grid">
            {differentiators.map((item) => (
              <article className="why-item reveal" key={item.index}>
                <div className="why-item__top">
                  <span className="why-item__index">{item.index}</span>
                  <span className="why-item__rule" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="why-item__title">{item.title}</h3>
                  <p className="why-item__statement">{item.statement}</p>
                  <p className="why-item__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="why-statement reveal">
            <p className="why-statement__text">
              <span>WE DON&apos;T JUST TURN IDEAS INTO PROJECTS.</span>{' '}
              <strong>WE TURN THEM INTO POSSIBILITIES.</strong>
            </p>
            <p className="why-statement__sub">
              Independent by design. Engineered for what&apos;s next.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="standard-preview-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              04 / The NEK Standard
            </p>
            <div>
              <h2 id="standard-preview-heading" className="section-head__title reveal">
                Our work. Our standard.
              </h2>
              <p className="section-head__note reveal">
                Six principles guide how we think, build and refine. A short preview
                of what holds every project to account.
              </p>
            </div>
          </div>

          <div className="principle-list">
            {principles.slice(0, 3).map((principle) => (
              <div className="principle-row reveal" key={principle.number}>
                <span className="principle-row__number">{principle.number}</span>
                <h3 className="principle-row__title">{principle.title}</h3>
                <p className="principle-row__desc">{principle.description}</p>
              </div>
            ))}
          </div>

          <div className="section-foot reveal">
            <Link className="text-link" to="/standard">
              Read all six principles
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
