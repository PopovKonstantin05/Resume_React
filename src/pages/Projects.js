import Project from '../components/project/Project.js';
import {projects} from '../helpers/projectsList.js';

function Projects() {
    return (
        <main className="section">
            <div className="container">
                <h2 className="title-1">Projects</h2>
            </div>
            <ul className="projects">
                {projects.map((project, index) => {
                    return (
                        <Project key={index} title={project.title} img={project.img} index={index} />
                    )
                })}
            </ul>
        </main>
    )
}

export default Projects