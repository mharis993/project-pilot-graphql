import { useQuery } from "@apollo/client/react";
import Spinner from "./Spinner";
import { GET_PROJECTS } from "../Queries/projectQueries";
import ProjectCard from "./ProjectCard";

function Projects() {
    const { loading, error, data } = useQuery(GET_PROJECTS);

    if (loading) return <Spinner />;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    if (data.projects.length === 0) return <p>No projects</p>;

    return (
        <div className="row mt-4">
            {!error && !loading && data.projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
    )
}

export default Projects;