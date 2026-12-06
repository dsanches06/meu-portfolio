import { Skeleton } from '../ui/Skeleton'

export default function HomeSkeleton() {
  return (
    <div className="home-skeleton" role="status" aria-label="A carregar portefólio">
      <span className="sr-only">A carregar conteúdo do portefólio...</span>

      <section className="hero hero-skeleton" aria-hidden="true">
        <div className="hero-copy">
          <Skeleton className="skeleton-pill" />
          <Skeleton className="skeleton-heading" />
          <Skeleton className="skeleton-heading skeleton-heading-short" />
          <Skeleton className="skeleton-paragraph" />
          <div className="skeleton-actions">
            <Skeleton className="skeleton-button" />
            <Skeleton className="skeleton-button skeleton-button-secondary" />
          </div>
        </div>
        <Skeleton className="skeleton-visual" />
      </section>

      <section className="about-skills about-skills-skeleton" aria-hidden="true">
        <Skeleton className="skeleton-profile" />
        <div className="skeleton-about-copy">
          <Skeleton className="skeleton-subheading" />
          <Skeleton className="skeleton-paragraph" />
          <Skeleton className="skeleton-paragraph skeleton-paragraph-short" />
          <Skeleton className="skeleton-meta" />
        </div>
        <div className="skeleton-skill-list">
          <Skeleton className="skeleton-subheading" />
          <div className="skeleton-skill-grid">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton className="skeleton-skill" key={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section projects-skeleton" aria-hidden="true">
        <div className="section-heading">
          <div>
            <Skeleton className="skeleton-eyebrow" />
            <Skeleton className="skeleton-subheading" />
          </div>
          <Skeleton className="skeleton-link" />
        </div>
        <div className="projects-grid">
          {Array.from({ length: 3 }, (_, index) => (
            <div className="skeleton-project-card" key={index}>
              <Skeleton className="skeleton-project-image" />
              <div className="skeleton-project-info">
                <Skeleton className="skeleton-project-type" />
                <Skeleton className="skeleton-project-title" />
                <Skeleton className="skeleton-project-description" />
                <Skeleton className="skeleton-project-tags" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
