import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus, FaUser, FaClock, FaFlag } from "react-icons/fa";
import CreateTaskModal from "../components/CreateTaskModal";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_PROJECT_TASKS } from "../Queries/taskQueries";
import TaskModal from "../components/TaskModal";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ErrorPage from "../components/ui/ErrorPage";

const COLUMNS = ["To Do", "In Progress", "In Review", "QA", "Completed"];

function Board() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const params = useParams();

    const { loading, error, data } = useQuery(GET_PROJECT_TASKS, { variables: { id: params.id } });

    if (loading) return <LoadingSkeleton />;

    if (error) return <ErrorPage />;

    return (
        <>
            <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">
                        🗂️ Project Board
                    </h1>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white px-5 py-2.5 rounded-xl shadow-md hover:opacity-90 hover:scale-[1.02] transition-all duration-300">
                        <FaPlus /> Create Task
                    </button>
                </div>

                {/* Scrollable Board */}
                <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 flex-nowrap">
                    {COLUMNS.map((column, index) => (
                        <div
                            key={column}
                            className={`
                                flex-shrink-0 
                                w-[270px] sm:w-[300px] 
                                bg-white border border-gray-100 rounded-2xl shadow-sm 
                                p-4 flex flex-col max-h-[78vh] 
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
                            <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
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
                task={selectedTask}
                show={showTaskModal}
                onClose={() => setShowTaskModal(false)}
            />
        </>
    );
}

export default Board;
