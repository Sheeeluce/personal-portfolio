import { useState } from "react"

export default function ProjectForm ({addProject}){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [image,setImage] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        const newProject = {
            title,
            description,
            image
        }

        addProject(newProject)
        setTitle("")
        setDescription("")
        setImage("")
    }

    return (
        <div className="form-card">
            <h2>Add new Project</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Project title.." name="title" onChange={(e)=>setTitle(e.target.value)}/>
                <textarea placeholder="Describe your project..." name="description" onChange={(e)=>setDescription(e.target.value)}></textarea>
                <input type="text" placeholder="Image URL" name="image" onChange={(e)=>setImage(e.target.value)}/>
                <button type="submit">Add Project</button>
            </form>
        </div>
    )
}