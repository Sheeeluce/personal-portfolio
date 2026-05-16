import { useState, useEffect } from "react"
import ProjectList from "./components/ProjectList"


function App() {
  const [projects, setProjects] = useState([])
  useEffect(() => {
    fetch
  })

  const [searchProject, setSearchProject] = useState("")

  const filteredProjects = projects.filter((project)=>
    project.title.toLowerCase().includes(searchProject.toLowerCase())
  )

  return (
    <>
      <ProjectList projects={filteredProjects}/>
    </>
  )
}

export default App
