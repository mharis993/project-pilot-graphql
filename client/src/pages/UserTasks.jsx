import { useQuery } from "@apollo/client/react";
import { GET_TASKS } from "../Queries/taskQueries";
import { motion } from "framer-motion";
import { FaFlag, FaClock, FaLayerGroup } from "react-icons/fa";

function UserTasks() {
    // const { user } = useUser();
    const userId = "68e9751216f9ec8933d19fe0";

    const { loading, error, data } = useQuery(GET_TASKS);

    if (loading)
        return (
            <div className="text-center text-gray-500 mt-10">
                Loading my tasks...
            </div>
        );

    if (error)
        return (
            <div className="text-center text-red-500 mt-10">
                Error loading my tasks.
            </div>
        );

    // Define the order of statuses
    const STATUS_ORDER = ["To Do", "In Progress", "In Review", "QA", "Completed"];

    // Filter user-specific tasks
    const userTasks =
        data?.tasks?.filter((task) => task.user?.id === userId) || [];

    // Group tasks by project
    const groupedTasks = userTasks.reduce((groups, task) => {
        const projectName = task.project?.name || "Untitled Project";
        if (!groups[projectName]) groups[projectName] = [];
        groups[projectName].push(task);
        return groups;
    }, {});

    // Sort each project’s tasks based on defined status order
    Object.keys(groupedTasks).forEach((project) => {
        groupedTasks[project].sort(
            (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)
        );
    });

    return (
        <div className="px-4 sm:px-8 py-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-3">
                <h1 className="text-3xl font-bold text-gray-800">
                    🧑‍💻 My Tasks
                </h1>
            </div>

            {/* Content */}
            <div className="space-y-10">
                {Object.entries(groupedTasks).map(([project, tasks]) => (
                    <div
                        key={project}
                        className="bg-white rounded-2xl shadow-md p-6 border border-gray-100"
                    >
                        {/* Project Title */}
                        <div className="flex items-center gap-2 mb-4">
                            <FaLayerGroup className="text-teal-500" />
                            <h2 className="text-2xl font-semibold text-gray-800">
                                {project}
                            </h2>
                            <span className="text-sm text-gray-500">
                                ({tasks.length}{" "}
                                {tasks.length > 1 ? "tasks" : "task"})
                            </span>
                        </div>

                        {/* Task List */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {tasks.map((task) => (
                                <motion.div
                                    key={task.id}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-gradient-to-r from-white to-gray-50 border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                                >
                                    {/* Task Title */}
                                    <h3 className="font-semibold text-gray-800 text-lg truncate mb-2">
                                        {task.name}
                                    </h3>

                                    {/* Priority + Status */}
                                    <div className="flex justify-between items-center mb-2 text-md">
                                        <div className="flex items-center gap-1 text-gray-600">
                                            <FaFlag
                                                className={
                                                    task.priority === "High"
                                                        ? "text-red-500"
                                                        : task.priority ===
                                                            "Medium"
                                                            ? "text-amber-500"
                                                            : "text-green-500"
                                                }
                                            />
                                            <span className="capitalize font-medium">
                                                {task.priority || "Low"}
                                            </span>
                                        </div>
                                        <span
                                            className={`px-2.5 py-1 text-sm rounded-full font-semibold ${task.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : task.status ===
                                                        "In Progress"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : task.status === "To Do"
                                                            ? "bg-gray-100 text-gray-700"
                                                            : task.status === "QA"
                                                                ? "bg-purple-100 text-purple-700"
                                                                : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {task.status}
                                        </span>
                                    </div>

                                    {/* Hours */}
                                    <div className="flex justify-between items-center text-md text-gray-600">
                                        <div className="flex items-center gap-1">
                                            <FaClock className="text-purple-500" />
                                            <span className="italic font-semibold">
                                                Log: {task.loggedHours || 0}h
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <FaClock className="text-blue-500" />
                                            <span className="italic font-semibold">
                                                Est: {task.estimatedHours || 0}h
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Empty State */}
                {Object.keys(groupedTasks).length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-lg font-medium">
                            You have no assigned tasks yet 🚀
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default UserTasks;
