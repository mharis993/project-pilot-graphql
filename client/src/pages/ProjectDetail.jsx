import { useQuery } from "@apollo/client/react";
import { GET_PROJECT } from "../Queries/projectQueries";
import { Link, useParams } from "react-router-dom";
import { FaTasks, FaTags, FaDollarSign, FaClock, FaBuilding, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIndustry, FaUserTie, FaGlobe } from "react-icons/fa";
import bowAvatar from "../assets/bow-avatar.jpg";
import cubeAvatar from "../assets/cube-avatar.jpg";
import fishAvatar from "../assets/fish-avatar.jpg";
import robotAvatar from "../assets/robot-avatar.jpg";
import rocketAvatar from "../assets/rocket-avatar.jpg";
import headphoneAvatar from "../assets/headphone-avatar.jpg";
import defaultAvatar from "../assets/default-avatar.jpg";
import EditDeleteProject from "../components/EditDeleteProject";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ErrorPage from "../components/ui/ErrorPage";

const AVATAR_MAPPINGS = {
    'bow-avatar.jpg': bowAvatar,
    'cube-avatar.jpg': cubeAvatar,
    'fish-avatar.jpg': fishAvatar,
    'robot-avatar.jpg': robotAvatar,
    'rocket-avatar.jpg': rocketAvatar,
    'headphone-avatar.jpg': headphoneAvatar,
    'default-avatar.jpg': defaultAvatar
};

function ProjectDetail() {
    const { id } = useParams();
    const { loading, error, data } = useQuery(GET_PROJECT, { variables: { id } });

    if (loading) return <LoadingSkeleton />;

    if (error) return <ErrorPage />;

    const project = data.project;

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4 sm:px-8 lg:px-16">
            <div className="max-w-6xl mx-auto space-y-10">
                {/* Edit Delete Project */}
                <EditDeleteProject project={project} />

                {/* Project Overview */}
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                    <div className="relative bg-gradient-to-r from-teal-500 to-emerald-500 h-40 flex items-center justify-center">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <img
                            src={AVATAR_MAPPINGS[project.avatarUrl] || defaultAvatar}
                            alt={project.name}
                            className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover relative z-10"
                        />
                    </div>

                    <div className="p-6 text-center sm:text-left">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">{project.name}</h1>
                        <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto sm:mx-0">
                            {project.description || "No description provided."}
                        </p>

                        {/* Labels */}
                        {project.labels?.length > 0 && (
                            <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                                {project.labels.split(",").map((label, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 text-xs font-medium rounded-full bg-teal-50 text-teal-700 border border-teal-200"
                                    >
                                        #{label.trim()}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* LEFT COLUMN */}
                    <div className="flex flex-col gap-6">
                        {/* Project Summary */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Project Summary</h3>
                            <div className="space-y-4 text-[15px] text-sm text-gray-700">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <FaTags className="text-teal-500 text-lg" /> Category:
                                    </span>
                                    <span className="font-medium">{project.category || "Uncategorized"}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <FaDollarSign className="text-teal-500 text-lg" /> Budget:
                                    </span>
                                    <span className="font-medium italic">$ {project.budget || "N/A"}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <FaClock className="text-teal-500 text-lg" /> Estimate:
                                    </span>
                                    <span className="font-medium italic">{project.estimates || "N/A"} hrs</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <FaTasks className="text-teal-500 text-lg" /> Status:
                                    </span>
                                    <span
                                        className={`px-3 py-1 text-xs rounded-full font-medium ${project.status === "Completed"
                                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                : project.status === "In Progress"
                                                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                                                    : "bg-gray-100 text-gray-700 border border-gray-200"
                                            }`}
                                    >
                                        {project.status || "N/A"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Team Members */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all flex-1">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Team Members</h3>

                            {project.members?.length ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {project.members.map((member) => (
                                        <div
                                            key={member.id}
                                            className="bg-gray-50 rounded-xl p-3 flex flex-col items-center text-center hover:bg-teal-50 transition-all"
                                        >
                                            <img
                                                src={member.avatarUrl}
                                                alt={member.name}
                                                className="w-12 h-12 rounded-full border-2 border-teal-400 object-cover shadow-sm mb-2"
                                            />
                                            <span className="text-sm font-medium text-gray-800 truncate w-full">
                                                {member.name}
                                            </span>

                                            {/* Additional project fields inside team card */}
                                            <div className="mt-2 text-xs text-gray-600 space-y-1">
                                                <div>
                                                    <span className="font-medium">Category:</span>{" "}
                                                    {project.category || "N/A"}
                                                </div>
                                                <div>
                                                    <span className="font-medium">Labels:</span>{" "}
                                                    {project.labels?.join(", ") || "N/A"}
                                                </div>
                                                <div>
                                                    <span className="font-medium">Budget:</span>{" "}
                                                    ${project.budget || "N/A"}
                                                </div>
                                                <div>
                                                    <span className="font-medium">Estimates:</span>{" "}
                                                    {project.estimates || "N/A"} hrs
                                                </div>
                                                <div>
                                                    <span className="font-medium">Status:</span>{" "}
                                                    {project.status || "N/A"}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-sm">No team members assigned yet.</p>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN - CLIENT INFO */}
                    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all flex flex-col justify-between">
                        <h3 className="text-xl font-semibold text-gray-800 pb-2">Client Info</h3>

                        <div className="space-y-5 text-[15px] text-gray-700">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaBuilding className="text-teal-500 text-lg" /> Client:
                                </span>
                                <span className="font-semibold text-gray-800 italic">{project.client?.name || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaEnvelope className="text-teal-500 text-lg" /> Email:
                                </span>
                                <span className="text-teal-700 font-semibold">{project.client?.email || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaPhone className="text-teal-500 text-lg" /> Phone:
                                </span>
                                <span className="font-semibold text-gray-800">{project.client?.phone || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaMapMarkerAlt className="text-teal-500 text-lg" /> Location:
                                </span>
                                <span className="italic text-gray-700">{project.client?.location || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaIndustry className="text-teal-500 text-lg" /> Industry:
                                </span>
                                <span className="font-semibold text-gray-800">{project.client?.industry || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaUserTie className="text-teal-500 text-lg" /> Role:
                                </span>
                                <span className="italic text-gray-700">{project.client?.role || "N/A"}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-gray-600 font-medium">
                                    <FaGlobe className="text-teal-500 text-lg" /> Social:
                                </span>
                                {project.client?.social ? (
                                    <Link
                                        to={project.client.social}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-teal-600 font-semibold hover:underline"
                                    >
                                        View Profile
                                    </Link>
                                ) : (
                                    <span className="font-semibold text-gray-800">N/A</span>
                                )}
                            </div>
                        </div>
                    </div>

                </div>


                {/* Task Section */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-all">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Tasks Overview</h3>
                    {project.tasks?.length ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {project.tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="p-4 rounded-xl border border-gray-200 hover:border-teal-400 shadow-sm hover:shadow-md transition-all"
                                >
                                    <h4 className="text-base font-semibold text-gray-800 mb-1">{task.title}</h4>
                                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{task.description}</p>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${task.status === "completed"
                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : task.status === "progress"
                                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                                : "bg-gray-100 text-gray-600 border border-gray-200"
                                            }`}
                                    >
                                        {task.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">No tasks added yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectDetail;