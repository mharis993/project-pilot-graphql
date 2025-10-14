import { useMutation, useQuery } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { FaSave, FaUserEdit } from "react-icons/fa";
import { GET_PROJECTS } from "../Queries/projectQueries";
import { GET_CLIENTS } from "../Queries/clientQueries";
import { UPDATE_PROJECT } from "../mutations/projectMutations";
import { toast } from "react-toastify";
import bowAvatar from "../assets/bow-avatar.jpg";
import cubeAvatar from "../assets/cube-avatar.jpg";
import fishAvatar from "../assets/fish-avatar.jpg";
import robotAvatar from "../assets/robot-avatar.jpg";
import rocketAvatar from "../assets/rocket-avatar.jpg";
import headphoneAvatar from "../assets/headphone-avatar.jpg";

const INITIAL_STATE = { name: '', description: '', status: 'new', client: {}, labels: '', category: '', avatarUrl: '', budget: '', estimates: '' };
const AVATARS = [
    { avatarUrl: 'bow-avatar.jpg', avatar: bowAvatar },
    { avatarUrl: 'cube-avatar.jpg', avatar: cubeAvatar },
    { avatarUrl: 'fish-avatar.jpg', avatar: fishAvatar },
    { avatarUrl: 'robot-avatar.jpg', avatar: robotAvatar },
    { avatarUrl: 'rocket-avatar.jpg', avatar: rocketAvatar },
    { avatarUrl: 'headphone-avatar.jpg', avatar: headphoneAvatar },
];
const STATUS_MAPPING = {
    'Completed': 'completed',
    'In Progress': 'progress',
    'Not Started': 'new'
}

function EditProjectModal({ show, onClose, project }) {
    const [projectData, setProjectData] = useState(INITIAL_STATE);

    const { loading, error, data } = useQuery(GET_CLIENTS);

    useEffect(() => {
        if (project) {
            setProjectData(project);
        }
    }, [project]);

    const [updateProject] = useMutation(UPDATE_PROJECT, {
        variables: {
            id: projectData.id,
            name: projectData.name,
            description: projectData.description,
            status: STATUS_MAPPING[projectData.status],
            clientId: projectData.clientId || null,
            labels: projectData.labels,
            category: projectData.category,
            avatarUrl: projectData.avatarUrl,
            budget: projectData.budget.toString(),
            estimates: projectData.estimates.toString()
        },
        refetchQueries: [{ query: GET_PROJECTS }]
    });

    function handleDataChange(event) {
        const { name, value } = event.target;
        setProjectData((prev) => ({ ...prev, [name]: value }));
    }

    function onSubmit(event) {
        // Prevent form from submitting
        event.preventDefault();

        const { name, estimates, budget, client } = projectData;
        // Check if required fields are filled
        if (!name.trim() || !client.id.trim() || !estimates.trim() || !budget.trim()) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            // udate project
            updateProject();
            // Show success message
            toast.success('Project has been updated successfully!');
            // Reset form
            // setProjectData(INITIAL_STATE);
            // Close modal after successful update
            onClose();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    }

    if (!show) return null;

    if (loading) return null;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <>
            {/* Backdrop */}
            <div className="modal-backdrop m-auto fade show"></div>

            {/* Modal */}
            <div
                className="modal m-auto fade show"
                style={{ display: "block" }}
                aria-modal="true"
                role="dialog"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content shadow-lg border-0 rounded-2xl overflow-hidden">
                        <div className="modal-header bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 px-4">
                            <h5 className="modal-title flex items-center gap-2 font-semibold text-gray-100">
                                <span className="bg-teal-200 text-teal-700 p-2 rounded-xl flex items-center justify-center">
                                    <FaUserEdit size={20} />
                                </span>
                                <span className="text-lg">Edit Project</span>
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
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
                                        value={STATUS_MAPPING[projectData.status]}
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
                                        value={projectData?.clientId}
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
                                        <FaSave className="text-white" />
                                        <span>Save Changes</span>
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

export default EditProjectModal;