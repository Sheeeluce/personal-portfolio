export default function ProjectCard({project}) {
    return (
        <div className="project-card">
            <img src={project.image} alt={project.title} className="project-image"/>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
        </div>
    )
}