import { Link } from "react-router-dom";

function ProjectCard({ project, logo }) {
    return (
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all border border-gray-100 w-full max-w-md mx-auto flex flex-col">
            <Link to={`/boards/${project.id}`} className="w-full">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-teal-500 shadow-md mb-4 shrink-0">
                    <img
                        src={logo}
                        alt={project.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-semibold text-gray-800 break-words">
                        {project.name}
                    </h2>
                </div>

                {/* Status */}
                <div className="flex flex-wrap justify-start mb-3">
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium shadow-sm whitespace-nowrap ${project.status === "Completed"
                            ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                            : project.status === "In Progress"
                                ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white"
                                : "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-500"
                            }`}
                    >
                        {project.status}
                    </span>
                </div>

                {/* Budget & Estimate */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm text-gray-700">
                    <div>
                        <p className="text-gray-500">Budget</p>
                        <p className="text-base font-semibold text-gray-900 break-words">
                            ${project.budget || "N/A"}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500">Estimate</p>
                        <p className="text-base font-semibold text-gray-900 break-words">
                            {project.estimates || "N/A"} hrs
                        </p>
                    </div>
                </div>

                {/* Labels */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.labels.split(",").map((label) => (
                        <span
                            key={label}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200"
                        >
                            {label}
                        </span>
                    ))}
                </div>
            </Link>
        </div>
    );
}

export default ProjectCard;
