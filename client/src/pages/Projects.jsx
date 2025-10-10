import { useQuery } from "@apollo/client/react";
import { GET_PROJECTS } from "../Queries/projectQueries";
import ProjectCard from "../components/ProjectCard";
import AddProjectModal from "../components/AddProjectModal";
import bowAvatar from "../assets/bow-avatar.jpg";
import cubeAvatar from "../assets/cube-avatar.jpg";
import fishAvatar from "../assets/fish-avatar.jpg";
import robotAvatar from "../assets/robot-avatar.jpg";
import rocketAvatar from "../assets/rocket-avatar.jpg";
import headphoneAvatar from "../assets/headphone-avatar.jpg";
import defaultAvatar from "../assets/default-avatar.jpg";

const AVATAR_MAPPINGS = {
    'bow-avatar.jpg': bowAvatar,
    'cube-avatar.jpg': cubeAvatar,
    'fish-avatar.jpg': fishAvatar,
    'robot-avatar.jpg': robotAvatar,
    'rocket-avatar.jpg': rocketAvatar,
    'headphone-avatar.jpg': headphoneAvatar,
    'default-avatar.jpg': defaultAvatar
};

function Projects() {
    const { loading, error, data } = useQuery(GET_PROJECTS);

    if (loading) return <div className="text-center text-gray-500 mt-10">Loading projects...</div>;

    if (error) return <div className="text-center text-red-500 mt-10">Error loading projects.</div>;

    return (
        <div className="p-6 md:mb-2 mb-8">
            <AddProjectModal />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        logo={project.avatarUrl ? AVATAR_MAPPINGS[project.avatarUrl] : defaultAvatar}
                        project={project}
                    />
                ))}
            </div>
        </div>
    )
}

export default Projects;