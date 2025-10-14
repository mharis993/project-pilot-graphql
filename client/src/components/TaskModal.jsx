import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaTrash, FaEdit, FaSave, FaUndo, FaUser, FaClock, FaLayerGroup } from "react-icons/fa";
import { useMutation, useQuery } from "@apollo/client/react";
import { DELETE_TASK, UPDATE_TASK } from "../mutations/taskMutations";
import { GET_PROJECT_TASKS, GET_TASKS } from "../Queries/taskQueries";
import ConfirmDelete from "./ConfirmDelete";
import { GET_USERS } from "../Queries/userQueries";
import { toast } from "react-toastify";

const STATUS_MAPPING = {
    'Not Started': 'new',
    'To Do': 'todo',
    'In Progress': 'progress',
    'In Review': 'review',
    'QA': 'qa',
    'Completed': 'completed',
};

const PRIORITY_MAPPING = {
    'Low': 'low',
    'Medium': 'medium',
    'High': 'high',
};

const TaskModal = ({ show, onClose, task = {} }) => {
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState(task || {});
    const [confirmDelete, setConfirmDelete] = useState(false);

    const { loading, error, data } = useQuery(GET_USERS);

    const [deleteTask] = useMutation(DELETE_TASK, {
        variables: { id: task?.id },
        refetchQueries: [{ query: GET_TASKS }],
    });

    const [updateTask] = useMutation(UPDATE_TASK, {
        variables: {
            id: task?.id,
            name: formData.name,
            description: formData.description,
            status: STATUS_MAPPING[formData.status] || formData.status,
            priority: PRIORITY_MAPPING[formData.priority] || formData.priority,
            loggedHours: formData.loggedHours,
            estimatedHours: formData.estimatedHours,
            tags: formData.tags,
            userId: formData.userId || null,
            projectId: task?.project?.id
        },
        refetchQueries: [{ query: GET_TASKS }, { query: GET_PROJECT_TASKS, variables: { id: task?.project?.id } }],
    });

    useEffect(() => {
        setFormData(task || {});
        setEditMode(false);
    }, [task, show]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async (event) => {
        event.preventDefault();
        // Check if required fields are filled
        if (!formData.name) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            // Update task
            await updateTask();
            // Show success message
            toast.success('Task has been updated successfully!');
            // Reset form
            setFormData({});
            // Close modal
            onClose();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    };

    if (loading) return null;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl shadow-2xl w-full max-w-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 120 }}
                    >
                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
                            aria-label="Close"
                        >
                            <FaTimes size={16} />
                        </button>

                        {/* HEADER */}
                        {editMode ? (
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                                Edit Task
                            </h2>
                        ) : (
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 break-words">
                                    {formData.name || "Untitled Task"}
                                </h2>
                            </div>
                        )}

                        {/* DETAIL VIEW */}
                        {!editMode ? (
                            <>
                                <div className="grid md:grid-cols-[1.3fr_1fr] gap-6">
                                    {/* Description (slightly smaller width) */}
                                    <div className="space-y-4">
                                        <div className="max-w-[45ch] overflow-scroll">
                                            {formData.description ? (
                                                <p className="text-gray-700 leading-relaxed text-[15px]">
                                                    {formData.description}
                                                </p>
                                            ) : (
                                                <p className="text-gray-400 italic">No description provided.</p>
                                            )}
                                        </div>

                                        {formData.tags && (
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {formData.tags.split(",").map((tag, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200"
                                                    >
                                                        #{tag.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Meta details (slightly larger width) */}
                                    <div className="space-y-4 bg-white/80 p-5 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="flex items-start gap-3 text-gray-700">
                                            <FaLayerGroup className="text-blue-500 mt-1" />
                                            <div>
                                                <div className="text-xs text-gray-500">Priority</div>
                                                <div className="font-medium text-gray-900">
                                                    {formData.priority || "—"}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 text-gray-700">
                                            <FaClock className="text-teal-500 mt-1" />
                                            <div>
                                                <div className="text-xs text-gray-500">Status</div>
                                                <div className="font-medium text-gray-900">
                                                    {formData.status || "—"}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 text-gray-700">
                                            <FaClock className="text-orange-500 mt-1" />
                                            <div>
                                                <div className="text-xs text-gray-500">Logged</div>
                                                <div className="italic font-semibold text-gray-800">
                                                    {formData.loggedHours || 0} hrs
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 text-gray-700">
                                            <FaClock className="text-purple-500 mt-1" />
                                            <div>
                                                <div className="text-xs text-gray-500">Estimate</div>
                                                <div className="italic font-semibold text-gray-800">
                                                    {formData.estimatedHours || 0} hrs
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 text-gray-700">
                                            <FaUser className="text-pink-500 mt-1" />
                                            <div>
                                                <div className="text-xs text-gray-500">Assignee</div>
                                                <div className="font-medium text-gray-900">
                                                    {formData.user?.name || "Unassigned"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-4 mt-4">
                                    <button
                                        onClick={() => setEditMode(true)}
                                        className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:opacity-95 transition"
                                    >
                                        <FaEdit /> Edit
                                    </button>

                                    <button
                                        onClick={() => setConfirmDelete(true)}
                                        className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-red-600 transition"
                                    >
                                        <FaTrash /> Delete
                                    </button>
                                </div>
                            </>

                        ) : (
                            /* EDIT MODE */
                            <form onSubmit={handleSave} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Name
                                    </label>
                                    <input
                                        name="name"
                                        value={formData.name || ""}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        placeholder="Task title"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description || ""}
                                        onChange={handleChange}
                                        rows={3}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                                        placeholder="Add task description..."
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Priority
                                        </label>
                                        <select
                                            name="priority"
                                            value={PRIORITY_MAPPING[formData.priority] || formData.priority}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        >
                                            <option value="high">High</option>
                                            <option value="medium">Medium</option>
                                            <option value="low">Low</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Status
                                        </label>
                                        <select
                                            name="status"
                                            value={STATUS_MAPPING[formData.status] || formData.status}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        >
                                            <option value="new">Not Started</option>
                                            <option value="todo">To Do</option>
                                            <option value="progress">In Progress</option>
                                            <option value="review">In Review</option>
                                            <option value="qa">QA</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Assignee */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Assignee
                                    </label>
                                    <select
                                        name="userId"
                                        value={formData.userId}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    >
                                        <option value="">Select Assignee</option>
                                        {data?.users.map((user) => (
                                            <option key={user.id} value={user.id}>
                                                {user.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Logged Hours
                                        </label>
                                        <input
                                            type="number"
                                            name="loggedHours"
                                            min="0"
                                            value={formData.loggedHours ?? ""}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Estimated Hours
                                        </label>
                                        <input
                                            type="number"
                                            name="estimatedHours"
                                            min="0"
                                            value={formData.estimatedHours ?? ""}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tags
                                    </label>
                                    <input
                                        name="tags"
                                        value={formData.tags || ""}
                                        onChange={handleChange}
                                        placeholder="comma, separated, tags"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditMode(false);
                                            setFormData(task || {});
                                        }}
                                        className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 rounded-lg font-medium transition"
                                    >
                                        <FaUndo /> Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-medium shadow-sm"
                                    >
                                        <FaSave /> Save
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}

            <ConfirmDelete
                open={confirmDelete}
                onClose={() => {
                    setConfirmDelete(false);
                    setEditMode(false);
                }}
                onConfirm={deleteTask}
                confirmMessage={`Are you sure you want to delete ${task?.name}?`}
            />
        </AnimatePresence>
    );
};

export default TaskModal;
