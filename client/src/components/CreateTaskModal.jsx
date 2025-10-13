import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaPlus } from "react-icons/fa";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_USERS } from "../Queries/userQueries";
import { toast } from "react-toastify";
import { ADD_TASK } from "../mutations/taskMutations";
import { GET_PROJECT_TASKS, GET_TASKS } from "../Queries/taskQueries";

const CreateTaskModal = ({ show, onClose, projectId }) => {
    const INITIAL_STATE = { name: '', description: '', priority: 'low', status: 'new', loggedHours: '', estimatedHours: '', tags: '', userId: '', projectId: '' };
    const [taskData, setTaskData] = useState({ name: '', description: '', priority: 'low', status: 'new', loggedHours: '', estimatedHours: '', tags: '', userId: '', projectId: '' });
    const { loading, error, data } = useQuery(GET_USERS);

    const [addTask] = useMutation(ADD_TASK, {
        variables: {
            name: taskData.name,
            description: taskData.description,
            priority: taskData.priority,
            status: taskData.status,
            loggedHours: taskData.loggedHours.toString(),
            estimatedHours: taskData.estimatedHours.toString(),
            tags: taskData.tags,
            userId: taskData.userId || null,
            projectId: projectId,
        },
        refetchQueries: [{ query: GET_PROJECT_TASKS, variables: { id: projectId } }, { query: GET_TASKS }]
    });

    const handleChange = (event) => {
        setTaskData({ ...taskData, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        // Prevent form from submitting
        event.preventDefault();
        // Check if required fields are filled
        if (!taskData.name.trim()) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (!projectId) {
            toast.error('Please provide a project ID!');
            return;
        }

        try {
            // Add task
            await addTask();
            // Show success message
            toast.success('Task has been created successfully!');
            // Reset form
            setTaskData(INITIAL_STATE);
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
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 120 }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
                        >
                            <FaTimes size={18} />
                        </button>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Create New Task
                        </h2>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4 pb-2">
                            {/* Task Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Task Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={taskData.name}
                                    onChange={handleChange}
                                    placeholder="Enter task name"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={taskData.description}
                                    onChange={handleChange}
                                    placeholder="Add short task details..."
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none resize-none"
                                    rows="3"
                                />
                            </div>

                            {/* Priority + Status */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Priority
                                    </label>
                                    <select
                                        name="priority"
                                        value={taskData.priority}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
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
                                        value={taskData.status}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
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
                                    value={taskData.userId}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                                >
                                    <option value="">Select Assignee</option>
                                    {data.users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Logged + Estimated Hours */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Logged Hours
                                    </label>
                                    <input
                                        type="number"
                                        name="loggedHours"
                                        value={taskData.loggedHours}
                                        onChange={handleChange}
                                        placeholder="0"
                                        min="0"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Estimated Hours
                                    </label>
                                    <input
                                        type="number"
                                        name="estimatedHours"
                                        value={taskData.estimatedHours}
                                        onChange={handleChange}
                                        placeholder="e.g. 10"
                                        min="0"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tags
                                </label>
                                <input
                                    type="text"
                                    name="tags"
                                    value={taskData.tags}
                                    onChange={handleChange}
                                    placeholder="Design, Frontend, Urgent"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white py-3 rounded-xl font-semibold shadow-md hover:scale-[1.02] hover:opacity-90 transition-all flex items-center justify-center gap-2"
                                >
                                    <FaPlus /> Create Task
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CreateTaskModal;
