import { pageSeo } from '../data/seo';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

const drivers = [
  {
    index: '01',
    title: 'Curiosity.',
    description: 'Asking better questions before settling on an answer.',
  },
  {
    index: '02',
    title: 'Independent thinking.',
    description: 'Forming our own judgement and building with a clear point of view.',
  },
  {
    index: '03',
    title: 'Engineering discipline.',
    description: 'Care in structure, reliability and the details that hold up over time.',
  },
  {
    index: '04',
    title: 'Creativity.',
    description: 'Finding expressive, unexpected ways to make technology feel human.',
  },
  {
    index: '05',
    title: 'Continuous improvement.',
    description: 'Treating every release as a step towards something better.',
  },
];

const blocks = [
  {
    index: '01',
    title: 'Our Perspective',
    paragraphs: [
      'We start by questioning the assumption behind the request. Rather than reaching for the familiar answer, we look at what is actually happening — the people involved, the friction they meet and what a better outcome would feel like.',
      'Purposeful engineering means choosing restraint where it helps and ambition where it matters. Technology is there to serve the idea, never to define it.',
    ],
  },
  {
    index: '02',
    title: 'More Than Projects',
    paragraphs: [
      'NEk LABS is also a place to explore. Alongside commissioned work, we develop independent products, prototypes and internal initiatives that let us test ideas, sharpen our thinking and follow curiosity wherever it leads.',
      'Those explorations are not side projects in spirit. They inform how we build, what we notice and the standard we bring to every collaboration.',
    ],
  },
  {
    index: '04',
    title: 'Our Direction',
    paragraphs: [
      'We want to build meaningful digital experiences, intelligent systems and products that earn a place in what comes next.',
      'The ambition is not volume. It is work that feels considered, useful and quietly ahead of its time — shaped by an independent studio that keeps learning and keeps building.',
    ],
  },
];

export function About() {
  usePageMeta(pageSeo['/about']);
  useReveal();

  return (
    <>
      <section className="about-hero" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-hero__grid">
            <div>
              <p className="eyebrow reveal">
                <span className="eyebrow__dot" aria-hidden="true" />
                02 / About
              </p>
              <h1 id="about-heading" className="about-hero__title reveal">
                BEYOND THE ORDINARY.
              </h1>
              <div className="about-hero__intro reveal">
                <p>
                  NEk LABS is an independent digital technology studio driven by
                  curiosity, engineering and the pursuit of meaningful innovation.
                </p>
                <p>
                  We explore ideas, develop digital products and engineer solutions
                  that address real-world challenges.
                </p>
                <p>
                  Our approach goes beyond delivering individual projects. We believe
                  in understanding problems, thinking independently and creating
                  experiences and systems designed to evolve.
                </p>
              </div>
            </div>

            <figure className="about-hero__figure reveal">
              <div className="about-hero__image-wrap">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/about-studio-640.webp 640w, /about-studio.webp 900w"
                    sizes="(max-width: 820px) 92vw, (max-width: 1440px) 45vw, 620px"
                  />
                  <img
                    className="about-hero__image"
                    src="/about-studio.jpg"
                    alt="Portrait in the NEk LABS studio, with NEk LABS signage in the background"
                    width={900}
                    height={1600}
                    decoding="async"
                    fetchPriority="high"
                  />
                </picture>
              </div>
              <figcaption className="about-hero__caption">
                <span className="mono">Fig. 01 / NEk LABS Studio</span>
                <span className="mono">Independent</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="manifesto-heading">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow reveal">
              <span className="eyebrow__dot" aria-hidden="true" />
              Studio Outlook
            </p>
            <div>
              <h2 id="manifesto-heading" className="manifesto__quote reveal">
                Not an agency of templates. <span>A studio of intent.</span>
              </h2>
              <p className="section-head__note reveal">
                Every digital product carries a point of view. Ours is shaped by
                precision, restraint and a commitment to making technology feel
                effortless.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Studio philosophy">
        <div className="container">
          {blocks.slice(0, 2).map((block) => (
            <div className="editorial-block reveal" key={block.index}>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {block.index} / Perspective
              </p>
              <div>
                <h2 className="editorial-block__title">{block.title}</h2>
                <div className="editorial-block__text" style={{ marginTop: 20 }}>
                  {block.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="editorial-block reveal">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              03 / Principles
            </p>
            <div>
              <h2 className="editorial-block__title">What Drives Us</h2>
              <div className="about-drivers">
                {drivers.map((driver) => (
                  <div className="about-driver" key={driver.index}>
                    <span className="mono">{driver.index}</span>
                    <h3 className="about-driver__title">{driver.title}</h3>
                    <p className="about-driver__desc">{driver.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {blocks.slice(2).map((block) => (
            <div className="editorial-block reveal" key={block.index}>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {block.index} / Perspective
              </p>
              <div>
                <h2 className="editorial-block__title">{block.title}</h2>
                <div className="editorial-block__text" style={{ marginTop: 20 }}>
                  {block.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
