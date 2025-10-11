import { useMutation } from "@apollo/client/react";
import { useRef, useState } from "react";
import { FaUserPlus } from "react-icons/fa";
import { ADD_CLIENT } from "../mutations/clientMutations";
import { GET_CLIENTS } from "../Queries/clientQueries";
import { toast } from 'react-toastify';

const INITIAL_STATE = { name: '', email: '', phone: '', industry: '', location: '', role: '', social: '' };

function ClientModal() {
    const closeButtonRef = useRef(null);
    const [clientData, setClientData] = useState(INITIAL_STATE);

    const [addClient] = useMutation(ADD_CLIENT, {
        variables: {
            name: clientData.name,
            email: clientData.email,
            phone: clientData.phone,
            industry: clientData.industry,
            location: clientData.location,
            role: clientData.role,
            social: clientData.social
        },
        update(cache, { data: { addClient } }) {
            const { clients } = cache.readQuery({ query: GET_CLIENTS });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: [...clients, addClient] }
            });
        }
    });

    function handleDataChange(event) {
        const { name, value } = event.target;
        setClientData((prev) => ({ ...prev, [name]: value }));
    }

    async function onSubmit(event) {
        // Prevent form from submitting
        event.preventDefault();

        const { name, email, phone, industry, location, role } = clientData;
        // Check if required fields are filled
        if (!name.trim() || !email.trim() || !phone.trim() || !industry.trim() || !location.trim() || !role.trim()) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            // Add client
            await addClient();
            // Show success message
            toast.success('Client added successfully!');
            // Reset form
            setClientData(INITIAL_STATE);
            // Close modal
            closeButtonRef.current.click();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    }

    return (
        <>
            <div className="flex items-center justify-between mt-4 mb-8 px-2">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">Clients List</h1>
                    <p className="text-sm text-gray-500">
                        View and manage all your clients.
                    </p>
                </div>

                <button
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#clientModal"
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 
                        text-white px-4 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg 
                        hover:from-blue-600 hover:to-indigo-700 active:scale-[0.98] transition-all"
                >
                    <FaUserPlus className="text-white text-lg" />
                    <span>Add Client</span>
                </button>
            </div>

            <div className="modal fade" id="clientModal" aria-labelledby="clientModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered max-w-lg">
                    <div className="modal-content border-0 shadow-lg rounded-2xl overflow-hidden">

                        {/* Header */}
                        <div className="modal-header bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 px-4">
                            <h5 className="modal-title flex items-center gap-2 font-semibold text-gray-100">
                                <span className="bg-blue-200 text-blue-600 p-2 rounded-xl flex items-center justify-center">
                                    <FaUserPlus size={20} />
                                </span>
                                <span className="text-lg">Add New Client</span>
                            </h5>
                            <button
                                type="button"
                                ref={closeButtonRef}
                                className="btn-close btn-close-white"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>

                        {/* Body */}
                        <div className="modal-body bg-white px-5 py-4">
                            <form onSubmit={onSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={clientData.name}
                                        onChange={handleDataChange}
                                        placeholder="John Doe"
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={clientData.email}
                                        onChange={handleDataChange}
                                        placeholder="john@example.com"
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        required
                                        value={clientData.phone}
                                        onChange={handleDataChange}
                                        placeholder="+1 234 567 890"
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Industry *</label>
                                    <input
                                        type="text"
                                        name="industry"
                                        required
                                        value={clientData.industry}
                                        onChange={handleDataChange}
                                        placeholder="Technology, Finance, Marketing..."
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                                    <input
                                        type="text"
                                        name="location"
                                        required
                                        value={clientData.location}
                                        onChange={handleDataChange}
                                        placeholder="New York, USA"
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Role / Position *</label>
                                    <input
                                        type="text"
                                        name="role"
                                        required
                                        value={clientData.role}
                                        onChange={handleDataChange}
                                        placeholder="Project Manager, CEO, Designer..."
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Social Link (optional)</label>
                                    <input
                                        type="url"
                                        name="social"
                                        value={clientData.social == null ? '' : clientData.social}
                                        onChange={handleDataChange}
                                        placeholder="https://linkedin.com/in/username"
                                        className="w-full rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition px-3 py-2.5 text-gray-800 placeholder-gray-400"
                                    />
                                </div>

                                <div className="flex justify-end pt-2">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 
                                        text-white font-medium px-5 py-2.5 rounded-lg hover:from-blue-700 
                                        hover:to-blue-600 active:scale-95 transition-all shadow-md"
                                    >
                                        <FaUserPlus className="text-white" />
                                        <span>Add Client</span>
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

export default ClientModal;