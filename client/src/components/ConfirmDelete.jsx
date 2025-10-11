import { toast } from 'react-toastify';

export default function ConfirmDelete({ open, onClose, onConfirm, confirmMessage }) {
    async function onConfirmDelete() {
        try {
            // Call the onConfirm function
            await onConfirm();
            // Show success message
            toast.success('Deleted successfully!');
        } catch (error) {
            toast.error(error.message || 'Something went wrong!');
        }
        // Close modal
        onClose();
    }

    if (!open) return null;

    return (
        <div
            className="fixed m-auto inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Confirm Deletion</h2>
                <p className="text-gray-600 mb-6">{confirmMessage}</p>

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
