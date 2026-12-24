export const ProjectCard = ({ title, description, tags, link, linkLabel }) => {
  return (
    <div className="info-card project-card">
      <h4>{title}</h4>
      <p>{description}</p>
      <div className="tag-row">
        {tags.map((tag) => (
          <span key={tag} className="tag-chip">{tag}</span>
        ))}
      </div>
      <a href={link} target={link.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">
        {linkLabel || (link.startsWith("https://github.com/") ? "View on GitHub" : "View project")} &rarr;
      </a>
    </div>
  )
}
