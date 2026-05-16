import ProjectCard from "./ProjectCard"

export default function ProjectList() {
    return(
        projects.map((project)=> 
        <ProjectCard
            key={project.id}
            project={project}
        />
        )
    )
}