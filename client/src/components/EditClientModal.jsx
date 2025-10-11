import { useMutation } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { FaSave, FaUserEdit } from "react-icons/fa";
import { toast } from "react-toastify";
import { GET_CLIENTS } from "../Queries/clientQueries";
import { UPDATE_CLIENT } from "../mutations/clientMutations";

const INITIAL_STATE = { name: '', email: '', phone: '', industry: '', location: '', role: '', social: '' };

const EditClientModal = ({ show, onClose, client }) => {
    const [clientData, setClientData] = useState(INITIAL_STATE);

    useEffect(() => {
        if (client) {
            setClientData(client);
        }
    }, [client]);

    const [updateClient] = useMutation(UPDATE_CLIENT, {
        variables: {
            id: clientData.id,
            name: clientData.name,
            email: clientData.email,
            phone: clientData.phone,
            industry: clientData.industry,
            location: clientData.location,
            role: clientData.role,
            social: clientData.social
        },
        update(cache, { data: { updateClient } }) {
            const { clients } = cache.readQuery({ query: GET_CLIENTS });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: clients.map(client => client.id === updateClient.id ? updateClient : client) }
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
            // update client
            updateClient();
            // Show success message
            toast.success('Client has been updated successfully!');
            // Reset form
            // setClientData(INITIAL_STATE);
            // Close modal after successful update
            onClose();
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
    }

    if (!show) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="modal-backdrop fade show"></div>

            {/* Modal */}
            <div
                className="modal fade show"
                style={{ display: "block" }}
                aria-modal="true"
                role="dialog"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content shadow-lg border-0 rounded-2xl overflow-hidden">
                        <div className="modal-header bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 px-4">
                            <h5 className="modal-title flex items-center gap-2 font-semibold text-gray-100">
                                <span className="bg-blue-200 text-blue-600 p-2 rounded-xl flex items-center justify-center">
                                    <FaUserEdit size={20} />
                                </span>
                                <span className="text-lg">Edit Client</span>
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                        </div>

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
    );
};

export default EditClientModal;
