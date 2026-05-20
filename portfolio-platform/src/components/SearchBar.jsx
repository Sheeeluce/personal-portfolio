export default function SearchBar({searchProject, setSearchProject}) {
    return (
        <div className="search-container">
            <input type="text" placeholder="Search Projects" value={searchProject} onChange={(e)=> setSearchProject(e.target.value)}/>
        </div>
    )
}