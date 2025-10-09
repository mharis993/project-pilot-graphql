import { useQuery } from "@apollo/client/react";
import ClientCard from '../components/ClientCard';
import { GET_CLIENTS } from "../Queries/clientQueries";
import ClientModal from "../components/ClientModal";
import { useState } from "react";
import EditClientModal from "../components/EditClientModal";
import ConfirmDelete from "../components/ConfirmDelete";

function Clients() {
    const [selectedClient, setSelectedClient] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [confirmClient, setConfirmClient] = useState(null);

    const handleEditClick = (client) => {
        setSelectedClient(client);
        setShowEditModal(true);
    };
    const { loading, error, data } = useQuery(GET_CLIENTS);

    if (loading) return <div className="text-center text-gray-500 mt-10">Loading clients...</div>;

    if (error) return <div className="text-center text-red-500 mt-10">Error loading clients.</div>;

    return (
        <div className="p-6 md:mb-2 mb-8">
            <ClientModal />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.clients.map((client) => (
                    <ClientCard
                        key={client.id}
                        client={client}
                        onEdit={handleEditClick}
                        onDelete={() => setConfirmClient(client)}
                    />
                ))}
            </div>

            <EditClientModal
                show={showEditModal}
                onClose={() => setShowEditModal(false)}
                client={selectedClient}
            />

            <ConfirmDelete
                open={!!confirmClient}
                client={confirmClient}
                onClose={() => setConfirmClient(null)}
            />
        </div>
    );
}

export default Clients;