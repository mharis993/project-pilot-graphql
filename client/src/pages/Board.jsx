import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus, FaUser, FaClock, FaFlag } from "react-icons/fa";
import CreateTaskModal from "../components/CreateTaskModal";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_PROJECT_TASKS } from "../Queries/taskQueries";
import bowAvatar from "../assets/bow-avatar.jpg";
import cubeAvatar from "../assets/cube-avatar.jpg";
import fishAvatar from "../assets/fish-avatar.jpg";
import robotAvatar from "../assets/robot-avatar.jpg";
import rocketAvatar from "../assets/rocket-avatar.jpg";
import headphoneAvatar from "../assets/headphone-avatar.jpg";
import defaultAvatar from "../assets/default-avatar.jpg";
import TaskModal from "../components/TaskModal";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ErrorPage from "../components/ui/ErrorPage";

const COLUMNS = ["To Do", "In Progress", "In Review", "QA", "Completed"];
const AVATARS = {
    'bow-avatar.jpg': bowAvatar,
    'cube-avatar.jpg': cubeAvatar,
    'fish-avatar.jpg': fishAvatar,
    'robot-avatar.jpg': robotAvatar,
    'rocket-avatar.jpg': rocketAvatar,
    'headphone-avatar.jpg': headphoneAvatar,
};

function Board() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const params = useParams();

    const { loading, error, data } = useQuery(GET_PROJECT_TASKS, { variables: { id: params.id } });

    if (loading) return <LoadingSkeleton />;

    if (error) return <ErrorPage />;

    const projectData = data?.projectTasks[0]?.project || {};

    return (
        <>
            <div className="p-6 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-800">
                        <img
                            src={AVATARS[projectData?.avatarUrl] || defaultAvatar}
                            alt="Avatar"
                            className="w-16 h-16 rounded-full object-cover shadow-md border-4 border-teal-500"
                        />
                        {projectData?.name || "Project"} Board
                    </h1>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white px-5 py-2.5 rounded-xl shadow-md hover:opacity-90 hover:scale-[1.02] transition-all duration-300">
                        <FaPlus /> Create Task
                    </button>
                </div>

                {/* Scrollable Board */}
                <div className="flex overflow-x-auto gap-6 pb-6 flex-nowrap h-fit">
                    {COLUMNS.map((column, index) => (
                        <div
                            key={column}
                            className={`
                                flex-shrink-0 
                                w-[270px] sm:w-[300px] 
                                bg-white border border-gray-100 rounded-2xl shadow-sm 
                                p-4 flex flex-col h-fit
                                ${index === COLUMNS.length - 1 ? "mr-4" : ""}
                            `}
                        >
                            {/* Column Header */}
                            <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center justify-between">
                                <span>{column}</span>
                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                                    {data.projectTasks.filter((task) => task.status === column).length}
                                </span>
                            </h2>

                            {/* Scrollable Task Area */}
                            <div className="flex flex-col gap-3 flex-grow">
                                {data.projectTasks
                                    .filter((task) => task.status === column)
                                    .map((task) => (
                                        <motion.div
                                            key={task.id}
                                            whileHover={{ scale: 1.02 }}
                                            onClick={() => {
                                                setSelectedTask(task);
                                                setShowTaskModal(true);
                                            }}
                                            className="bg-gradient-to-r from-white to-gray-50 border cursor-pointer border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
                                        >
                                            {/* Title */}
                                            <h3 className="font-semibold text-gray-800 text-sm pr-2 mb-2 truncate">
                                                {task.name}
                                            </h3>

                                            {/* Priority + Assignee */}
                                            <div className="flex justify-between items-center mb-2 text-sm">
                                                <div className="flex items-center gap-1 text-gray-600">
                                                    <FaFlag
                                                        className={
                                                            task.priority === "High"
                                                                ? "text-red-500"
                                                                : task.priority === "Medium"
                                                                    ? "text-amber-500"
                                                                    : "text-green-500"
                                                        }
                                                    />
                                                    <span className="font-medium">{task.priority}</span>
                                                </div>

                                                <div className="flex items-center gap-1 text-gray-600">
                                                    {task.user?.name ? (
                                                        <>
                                                            <FaUser className="text-teal-500 text-xs" />
                                                            <span className="truncate max-w-[90px]">
                                                                {task.user?.name}
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FaUser className="text-gray-400 text-xs" />
                                                            <span>Unassigned</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Hours */}
                                            <div className="flex justify-between items-center mt-1 text-xs sm:text-sm text-gray-600">
                                                <div className="flex items-center gap-1">
                                                    <FaClock className="text-purple-500" />
                                                    <span>Log: {task.loggedHours || 0}h</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <FaClock className="text-blue-500" />
                                                    <span>Est: {task.estimatedHours || 0}h</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                {data.projectTasks.filter((task) => task.status === column).length === 0 && (
                                    <p className="text-sm text-gray-400 text-center mt-4">
                                        No tasks yet
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            <CreateTaskModal
                projectId={params.id}
                show={showCreateModal}
                onClose={() => setShowCreateModal(false)}
            />

            <TaskModal
                task={{...selectedTask, userId: selectedTask?.user?.id}}
                show={showTaskModal}
                onClose={() => setShowTaskModal(false)}
            />
        </>
    );
}

export default Board;
