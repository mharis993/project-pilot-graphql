import { Link } from "react-router-dom";

function ProjectCard({ project, logo }) {
    return (
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all border border-gray-100 w-full max-w-md mx-auto flex flex-col">
            <div className="flex flex-col items-center sm:items-start flex-1">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-teal-500 shadow-md mb-4">
                    <img
                        src={logo}
                        alt={project.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Header */}
                <div className="w-full flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 leading-tight break-words">
                        {project.name}
                    </h2>
                </div>

                {/* Status */}
                <div className="flex flex-wrap justify-start mb-3">
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm whitespace-nowrap ${project.status === "Completed"
                                ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                                : project.status === "In Progress"
                                    ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white"
                                    : "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-600"
                            }`}
                    >
                        {project.status}
                    </span>
                </div>

                {/* Budget & Estimate */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm text-gray-700 w-full">
                    <div>
                        <p className="text-gray-500 font-medium mb-1">💰 Budget</p>
                        <p className="text-base font-semibold text-gray-900 break-words">
                            ${project.budget || "N/A"}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500 font-medium mb-1">⏱️ Estimate</p>
                        <p className="text-base font-semibold text-gray-900 break-words">
                            {project.estimates || "N/A"} hrs
                        </p>
                    </div>
                </div>

                {/* Labels */}
                <div className="flex flex-wrap gap-2 mb-6 min-h-[40px]">
                    {project.labels.split(",").map((label) => (
                        <span
                            key={label}
                            className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border border-teal-200 hover:from-teal-100 hover:to-teal-200 transition-colors duration-200"
                        >
                            #{label.trim()}
                        </span>
                    ))}
                </div>

                {/* Spacer to push buttons to bottom */}
                <div className="flex-grow"></div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 w-full mt-auto">
                    {/* View Details - minimal modern link style */}
                    <Link
                        to={`/projects/${project.id}`}
                        className="flex-1 text-center text-teal-600 font-semibold py-2.5 rounded-xl border border-transparent hover:border-teal-500 hover:text-teal-700 transition-all duration-200 underline-offset-4 hover:underline"
                    >
                        View Details →
                    </Link>

                    {/* Open Board - solid button style */}
                    <Link
                        to={`/boards/${project.id}`}
                        className="flex-1 text-center bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold py-2.5 rounded-xl shadow-sm hover:shadow-md hover:opacity-90 transition-all"
                    >
                        Open Board
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;
