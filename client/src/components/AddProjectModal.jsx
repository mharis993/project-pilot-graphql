import { useMutation, useQuery } from "@apollo/client/react";
import { useRef, useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { GET_PROJECTS } from "../Queries/projectQueries";
import { GET_CLIENTS } from "../Queries/clientQueries";
import { ADD_PROJECT } from "../mutations/projectMutations";
import { toast } from "react-toastify";
import bowAvatar from "../assets/bow-avatar.jpg";
import cubeAvatar from "../assets/cube-avatar.jpg";
import fishAvatar from "../assets/fish-avatar.jpg";
import robotAvatar from "../assets/robot-avatar.jpg";
import rocketAvatar from "../assets/rocket-avatar.jpg";
import headphoneAvatar from "../assets/headphone-avatar.jpg";

const INITIAL_STATE = { name: '', description: '', status: 'new', clientId: '', labels: '', category: '', avatarUrl: '', budget: '', estimates: '' };
const AVATARS = [
    { avatarUrl: 'bow-avatar.jpg', avatar: bowAvatar },
    { avatarUrl: 'cube-avatar.jpg', avatar: cubeAvatar },
    { avatarUrl: 'fish-avatar.jpg', avatar: fishAvatar },
    { avatarUrl: 'robot-avatar.jpg', avatar: robotAvatar },
    { avatarUrl: 'rocket-avatar.jpg', avatar: rocketAvatar },
    { avatarUrl: 'headphone-avatar.jpg', avatar: headphoneAvatar },
];

function AddProjectModal() {
    const closeButtonRef = useRef(null);
    const [projectData, setProjectData] = useState(INITIAL_STATE);

    const { loading, error, data } = useQuery(GET_CLIENTS);

    const [addProject] = useMutation(ADD_PROJECT, {
        variables: {
            name: projectData.name,
            description: projectData.description,
            status: projectData.status,
            clientId: projectData.clientId,
            labels: projectData.labels,
            category: projectData.category,
            avatarUrl: projectData.avatarUrl,
            budget: projectData.budget.toString(),
            estimates: projectData.estimates.toString()
        },
        update(cache, { data: { addProject } }) {
            const { projects } = cache.readQuery({ query: GET_PROJECTS });
            cache.writeQuery({
                query: GET_PROJECTS,
                data: { projects: [...projects, addProject] }
            });
        }
    });

    function handleDataChange(event) {
        const { name, value } = event.target;
        setProjectData((prev) => ({ ...prev, [name]: value }));
    }

    async function onSubmit(event) {
        // Prevent form from submitting
        event.preventDefault();

        const { name, estimates, budget, clientId } = projectData;
        // Check if required fields are filled
        if (!name || !clientId || !estimates || !budget) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            // Add project
            await addProject();
            // Show success message
            toast.success('Project added successfully!');
            // Reset form
            setProjectData(INITIAL_STATE);
            // Close modal
            closeButtonRef.current.click();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    }

    if (loading) return null;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <>
            <div className="flex items-center justify-between mt-4 mb-8 px-2">
                {/* Left Section */}
                <div>
                    <h1 className="text-3xl font-semibold text-gray-800">Project Boards</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Organize and manage your projects.
                    </p>
                </div>

                {/* Add Project Button */}
                <button
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#addProjectModal"
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-600 
                    text-white px-4 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg 
                    hover:from-teal-600 hover:to-emerald-700 active:scale-[0.98] transition-all"
                >
                    <FaPlusCircle className="text-white text-lg" />
                    <span>Add Project</span>
                </button>
            </div>

            <div className="modal fade" id="addProjectModal" aria-labelledby="addProjectModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered max-w-lg">
                    <div className="modal-content border-0 shadow-xl rounded-2xl overflow-hidden">

                        {/* Header */}
                        <div className="modal-header bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 px-4">
                            <h5 className="modal-title flex items-center gap-2 font-semibold text-gray-100" id="addProjectModalLabel">
                                <span className="bg-teal-200 text-teal-700 p-2 rounded-xl flex items-center justify-center">
                                    <FaPlusCircle size={20} />
                                </span>
                                <span className="text-lg">Create New Project</span>
                            </h5>
                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                                ref={closeButtonRef}
                            ></button>
                        </div>

                        <div className="modal-body bg-white px-5 py-4">
                            <form onSubmit={onSubmit} className="space-y-4">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={projectData.name}
                                        onChange={handleDataChange}
                                        placeholder="Website Redesign"
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        name="description"
                                        value={projectData.description}
                                        onChange={handleDataChange}
                                        placeholder="Short description about the project..."
                                        rows={3}
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition resize-none"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        name="status"
                                        value={projectData.status}
                                        onChange={handleDataChange}
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 transition"
                                    >
                                        <option value="new" className="bg-white text-gray-700 hover:bg-teal-50">Not Started</option>
                                        <option value="progress" className="bg-white text-gray-700 hover:bg-teal-50">In Progress</option>
                                        <option value="completed" className="bg-white text-gray-700 hover:bg-teal-50">Completed</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                                    <select
                                        name="clientId"
                                        required
                                        value={projectData.clientId}
                                        onChange={handleDataChange}
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 transition"
                                    >
                                        <option value="">Select Client</option>
                                        {data.clients.map((client) => (
                                            <option key={client.id} value={client.id}>
                                                {client.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Labels (comma separated)</label>
                                    <input
                                        type="text"
                                        name="labels"
                                        value={projectData.labels}
                                        onChange={handleDataChange}
                                        placeholder="Design, Frontend, Backend"
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <input
                                        type="text"
                                        name="category"
                                        value={projectData.category}
                                        onChange={handleDataChange}
                                        placeholder="Development, Marketing, UI/UX"
                                        className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Estimate (hrs) *</label>
                                        <input
                                            type="number"
                                            name="estimates"
                                            required
                                            value={projectData.estimates}
                                            onChange={handleDataChange}
                                            placeholder="120"
                                            className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Budget ($) *</label>
                                        <input
                                            type="number"
                                            name="budget"
                                            required
                                            value={projectData.budget}
                                            onChange={handleDataChange}
                                            placeholder="5000"
                                            className="w-full rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 px-3 py-2.5 text-gray-800 placeholder-gray-400 transition"
                                        />
                                    </div>
                                </div>

                                {/* Avatar Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Choose an Avatar</label>
                                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                                        {AVATARS.map((data) => (
                                            <div
                                                key={data.avatarUrl}
                                                onClick={(e) => setProjectData({ ...projectData, avatarUrl: data.avatarUrl })}
                                                className={`cursor-pointer rounded-full border-2 p-0.5 transition-all duration-200 ${projectData.avatarUrl === data.avatarUrl
                                                    ? "border-teal-500 ring-2 ring-teal-200 scale-105"
                                                    : "border-transparent hover:scale-105 hover:border-gray-300"
                                                    }`}
                                            >
                                                <img
                                                    src={data.avatar}
                                                    alt={data.avatarUrl}
                                                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end pt-2">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 
                                        text-white font-medium px-5 py-2.5 rounded-lg hover:from-teal-600 hover:to-teal-700 
                                        active:scale-95 transition-all shadow-md"
                                    >
                                        <FaPlusCircle className="text-white" />
                                        <span>Create Project</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddProjectModal;