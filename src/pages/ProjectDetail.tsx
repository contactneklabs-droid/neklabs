import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from '../components/Icons';
import { PageBanner } from '../components/PageBanner';
import { resolveProjectSlugByToken, routes } from '../config/routes';
import { getProjectBySlug, projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const resolvedSlug =
    resolveProjectSlugByToken(
      slug,
      projects.map((p) => p.slug)
    ) ?? slug;
  const project = resolvedSlug ? getProjectBySlug(resolvedSlug) : undefined;
  const index = project ? projects.findIndex((p) => p.slug === project.slug) : 0;
  const next = projects[(index + 1) % projects.length];

  usePageMeta({
    title: project
      ? `${project.name} — Selected Work | NEk LABS`
      : 'Selected Work — NEk LABS',
    description: project
      ? `${project.name}: ${project.category}. ${project.status}. Selected work from NEk LABS.`
      : 'Selected work from NEk LABS.',
    path: `/work/${slug ?? ''}`,
  });
  useReveal([slug]);

  if (!project) {
    return (
      <PageBanner
        index="03"
        label="Selected Work"
        title="PROJECT NOT FOUND."
        lead="This entry is not available."
      >
        <div style={{ marginTop: 32 }}>
          <Link className="btn" to="/#selected-work">
            <ArrowLeft />
            Back to selected work
          </Link>
        </div>
      </PageBanner>
    );
  }

  return (
    <div className="case-page">
      <PageBanner
        index={`03 / ${project.index}`}
        label="Selected Work"
        title={project.name}
        lead={project.category}
      >
        <div style={{ marginTop: 36 }}>
          <Link className="back-link" to="/#selected-work">
            <ArrowLeft />
            Back to selected work
          </Link>
        </div>
      </PageBanner>

      <section className="section section--flush" aria-label="Project details">
        <div className="container">
          <div className="project-detail__meta">
            <div className="project-detail__meta-item">
              <span className="mono">Category</span>
              <strong>{project.category}</strong>
            </div>
            <div className="project-detail__meta-item">
              <span className="mono">Year</span>
              <strong>{project.year}</strong>
            </div>
            <div className="project-detail__meta-item">
              <span className="mono">Status</span>
              <strong>{project.status}</strong>
            </div>
          </div>

          <figure className="case-cover reveal">
            <img
              src={project.image}
              alt={`${project.name} — ${project.category}`}
              loading="eager"
            />
          </figure>

          <div className="case-layout">
            <div className="case-narrative reveal">
              <div className="case-block">
                <p className="eyebrow">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  Overview
                </p>
                <p className="case-lead">{project.overview}</p>
              </div>

              <div className="case-block">
                <p className="mono case-label">01 / Challenge</p>
                <p className="case-copy">{project.problem}</p>
              </div>

              <div className="case-block">
                <p className="mono case-label">02 / Engineering Approach</p>
                <p className="case-copy">{project.approach}</p>
              </div>
            </div>

            <aside className="case-sidebar reveal" aria-label="Project specifications">
              <div className="case-sidebar__card">
                <p className="mono case-label">03 / Key Deliverables</p>
                <ul className="case-deliverables">
                  {project.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="case-sidebar__divider" aria-hidden="true" />

                <p className="mono case-label">Technology Stack</p>
                <div className="project-detail__tags" aria-label="Technology stack">
                  {project.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="case-sidebar__divider" aria-hidden="true" />

                <p className="mono case-label">Focus Areas</p>
                <div className="project-detail__tags" aria-label="Focus areas">
                  {project.focus.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="case-sidebar__cta">
                  <Link className="btn" to={routes.contact}>
                    Enquire about a similar project
                    <ArrowUpRight />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <Link className="case-next reveal" to={routes.work(next.slug)}>
            <div className="case-next__meta">
              <span className="mono">Next Case Study · {next.index}</span>
              <span className="mono">{next.category}</span>
            </div>
            <div className="case-next__row">
              <span className="case-next__title">{next.name}</span>
              <ArrowUpRight size={22} className="case-next__arrow" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
