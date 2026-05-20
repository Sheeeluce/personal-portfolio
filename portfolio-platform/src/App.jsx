import { useState, useEffect } from "react"
import ProjectList from "./components/ProjectList"
import Header from "./components/Header"
import SearchBar from "./components/SearchBar"
import ProjectForm from "./components/ProjectForm"
import "./App.css"

function App() {
  const [projects, setProjects] = useState([])
  useEffect(() => {
    fetch("http://localhost:3002/projects")
    .then ((resp) => resp.json())
    .then((data) => setProjects(data))
  },[])

  function addProject (newProject) {
    fetch("http://localhost:3002/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProject)
    })
    .then((resp) => resp.json())
    .then((addedProject) =>{
      setProjects([...projects, addedProject])
    })
  }

  const [searchProject, setSearchProject] = useState("")

  const filteredProjects = projects.filter((project)=>
    project.title.toLowerCase().includes(searchProject.toLowerCase())
  )

  const [showForm, setShowForm] = useState(false);

  function handleToggleForm(){
    setShowForm(!showForm)
  }

  return (
    <>
    <div className="app-container">
    <Header/>
    
    <div className="button-container">
      <button onClick={handleToggleForm}>
        {showForm ? "Close Form" : "Add Project"}
      </button>
    </div>

    <div className="main-layout">
      <div>
        {showForm && (
        <ProjectForm addProject={addProject}/>
        )}
        
        <SearchBar 
          searchProject={searchProject}
          setSearchProject={setSearchProject}
        />

        <ProjectList projects={filteredProjects}/>
      </div>
    </div>
    </div>
    </>
  )
}

export default App
