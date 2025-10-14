import { useQuery } from "@apollo/client/react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaFilter, FaClock, FaUser, FaLayerGroup, FaFlag } from "react-icons/fa";
import { GET_TASKS } from "../Queries/taskQueries";
import TaskModal from "../components/TaskModal";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ErrorPage from "../components/ui/ErrorPage";

const statusOrder = ["Not Started", "To Do", "In Progress", "In Review", "QA", "Completed"];

export default function Backlog() {
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const { loading, error, data } = useQuery(GET_TASKS);

    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState({ project: "", assignee: "", priority: "" });

    const tasks = useMemo(() => data?.tasks || [], [data]);

    // Filter + search logic
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch =
                task.name.toLowerCase().includes(search.toLowerCase()) ||
                task.project?.name.toLowerCase().includes(search.toLowerCase());
            const matchesProject = !filters.project || task.project?.id === filters.project;
            const matchesAssignee = !filters.assignee || task.user?.id === filters.assignee;
            const matchesPriority = !filters.priority || task.priority === filters.priority;
            return matchesSearch && matchesProject && matchesAssignee && matchesPriority;
        });
    }, [tasks, search, filters]);

    const groupedTasks = useMemo(() => {
        const groups = {};
        statusOrder.forEach((status) => (groups[status] = []));
        filteredTasks.forEach((task) => {
            if (!groups[task.status]) groups[task.status] = [];
            groups[task.status].push(task);
        });
        return groups;
    }, [filteredTasks]);

    if (loading) return <LoadingSkeleton />;

    if (error) return <ErrorPage />;

    return (
        <div className="px-4 sm:px-8 py-8 min-h-screen bg-gray-50">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-gray-800">📋 Backlog</h1>
                {/* Search + Filters */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full sm:w-64">
                        <FaSearch className="absolute left-3 top-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-white shadow-sm"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <FaFilter className="text-gray-400" />

                        {/* Project Filter */}
                        <select
                            className="rounded-lg border border-gray-200 py-2 px-3 bg-white shadow-sm focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFilters({ ...filters, project: e.target.value })}
                        >
                            <option value="">Project</option>
                            {[...new Set(tasks.map((t) => t.project?.name))].map((projectName, idx) =>
                                projectName ? (
                                    <option
                                        key={idx}
                                        value={tasks.find((t) => t.project?.name === projectName)?.project?.id}
                                    >
                                        {projectName}
                                    </option>
                                ) : null
                            )}
                        </select>

                        {/* Assignee Filter */}
                        <select
                            className="rounded-lg border border-gray-200 py-2 px-3 bg-white shadow-sm focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}
                        >
                            <option value="">Assignee</option>
                            {[...new Set(tasks.map((t) => t.user?.name))].map((name, idx) =>
                                name ? (
                                    <option key={idx} value={tasks.find((t) => t.user?.name === name)?.user?.id}>
                                        {name}
                                    </option>
                                ) : null
                            )}
                        </select>

                        {/* Priority Filter */}
                        <select
                            className="rounded-lg border border-gray-200 py-2 px-3 bg-white shadow-sm focus:ring-2 focus:ring-blue-400"
                            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                        >
                            <option value="">Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Task List (Modern Cards) */}
            <div className="space-y-8 pb-6">
                {statusOrder.map((status) => (
                    <div key={status}>
                        <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center gap-2 pl-2">
                            <FaLayerGroup className="text-teal-500" />
                            {status} ({groupedTasks[status]?.length || 0})
                        </h2>

                        <div className="flex flex-col gap-4 overflow-x-auto no-scrollbar p-2">
                            {groupedTasks[status]?.length === 0 ? (
                                <p className="text-gray-400 italic">No tasks</p>
                            ) : (
                                groupedTasks[status].map((task) => (
                                    <motion.div
                                        key={task.id}
                                        whileHover={{ scale: 1.01 }}
                                        transition={{ duration: 0.2 }}
                                        onClick={() => {
                                            setSelectedTask(task);
                                            setShowTaskModal(true);
                                        }}
                                        className="bg-white p-5 cursor-pointer rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3
                                                    className="font-semibold text-gray-800 text-xl truncate"
                                                >
                                                    {task.name}
                                                </h3>
                                            </div>

                                            {/* Meta Info */}
                                            <div className="flex flex-wrap gap-6 mt-3 text-gray-700 text-lg items-center">
                                                <span>
                                                    <strong>Project:</strong> {task.project?.name || "—"}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaUser className="text-gray-500" /> {task.user?.name || "Unassigned"}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaFlag
                                                        className={
                                                            task.priority === "High"
                                                                ? "text-red-500"
                                                                : task.priority === "Medium"
                                                                    ? "text-amber-500"
                                                                    : "text-green-500"
                                                        }
                                                    />{" "}
                                                    {task.priority}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaClock className="text-purple-500" /> {task.loggedHours || 0}h
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FaClock className="text-blue-500" /> {task.estimatedHours || 0}h
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <TaskModal
                task={{...selectedTask, userId: selectedTask?.user?.id}}
                show={showTaskModal}
                onClose={() => setShowTaskModal(false)}
            />
        </div>
    );
}
