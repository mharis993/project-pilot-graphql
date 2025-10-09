import { useMutation, useQuery } from "@apollo/client/react";
import ClientCard from '../components/ClientCard';
import { GET_CLIENTS } from "../Queries/clientQueries";
import ClientModal from "../components/ClientModal";
import { useState } from "react";
import EditClientModal from "../components/EditClientModal";
import ConfirmDelete from "../components/ConfirmDelete";
import { DELETE_CLIENT } from "../mutations/clientMutations";

function Clients() {
    const [selectedClient, setSelectedClient] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [confirmClient, setConfirmClient] = useState(null);

    const [deleteClient] = useMutation(DELETE_CLIENT, {
            variables: { id: confirmClient?.id },
            update(cache, { data: { deleteClient } }) {
                const { clients } = cache.readQuery({ query: GET_CLIENTS });
                cache.writeQuery({
                    query: GET_CLIENTS,
                    data: { clients: clients.filter(client => client?.id !== deleteClient.id) }
                });
            }
            // refetchQueries: [{ query: GET_CLIENTS }] // refetch all queries (can slow down the app)
        });

    const { loading, error, data } = useQuery(GET_CLIENTS);

    const handleEditClick = (client) => {
        setSelectedClient(client);
        setShowEditModal(true);
    };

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
                open={confirmClient}
                onClose={() => setConfirmClient(null)}
                onConfirm={deleteClient}
                confirmMessage={`Are you sure you want to delete ${confirmClient?.name}?`}
            />
        </div>
    );
}

export default Clients;