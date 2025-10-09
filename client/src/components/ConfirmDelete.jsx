import { DELETE_CLIENT } from '../mutations/clientMutations';
import { useMutation } from '@apollo/client/react';
import { GET_CLIENTS } from '../Queries/clientQueries';
import { toast } from 'react-toastify';

export default function ConfirmDelete({ open, client, onClose }) {
    const [deleteClient] = useMutation(DELETE_CLIENT, {
        variables: { id: client?.id },
        update(cache, { data: { deleteClient } }) {
            const { clients } = cache.readQuery({ query: GET_CLIENTS });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: clients.filter(client => client?.id !== deleteClient.id) }
            });
        }
        // refetchQueries: [{ query: GET_CLIENTS }] // refetch all queries (can slow down the app)
    });

    function onConfirmDelete() {
        deleteClient();
        toast.success('Client has been deleted successfully!');
        onClose();
    }

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Confirm Deletion</h2>
                <p className="text-gray-600 mb-6">{`Are you sure you want to delete ${client?.name}?`}</p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirmDelete}
                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
