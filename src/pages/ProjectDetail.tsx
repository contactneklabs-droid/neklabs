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
    <>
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

          <div className="project-detail__body">
            <div className="reveal">
              <div style={{ marginBottom: 28 }}>
                <Link className="text-link" to="/#selected-work">
                  <ArrowLeft />
                  Back to Selected Work
                </Link>
              </div>
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Overview
              </p>
              <p className="project-detail__summary" style={{ marginTop: 26 }}>
                {project.summary}
              </p>
              <div className="project-detail__tags">
                {project.focus.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 44 }}>
                <Link className="text-link" to={routes.contact}>
                  Enquire about a similar project
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>

          <div className="editorial-block reveal" style={{ paddingBottom: 0, borderBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Next entry
            </p>
            <div>
              <Link className="text-link" to={routes.work(next.slug)}>
                {next.name}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
