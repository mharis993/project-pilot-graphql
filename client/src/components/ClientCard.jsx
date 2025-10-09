import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaEdit, FaTrash, FaMapMarkerAlt, FaGlobe, FaIndustry } from "react-icons/fa";

function ClientCard({ client, onEdit, onDelete }) {
    return (
        <div
            key={client.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 flex flex-col justify-between hover:-translate-y-1 duration-200 w-full max-w-md mx-auto sm:max-w-full"
        >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 flex-wrap sm:flex-nowrap">
                <div className="bg-blue-600 text-white w-14 h-14 flex items-center justify-center rounded-full text-xl font-bold shadow-sm">
                    {client.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800 break-words">{client.name}</h2>
                    <p className="text-sm text-gray-500 italic">{client.role}</p>
                </div>
            </div>

            {/* Details */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3 mt-2 border border-gray-100 text-sm sm:text-base">
                <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <FaEnvelope className="text-blue-500 mt-1 shrink-0" />
                    <div className="text-gray-700 break-words min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-500">Email</p>
                        <p className="font-semibold truncate sm:whitespace-normal">{client.email}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <FaPhone className="text-green-500 mt-1 shrink-0" />
                    <div className="text-gray-700 break-words min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-500">Phone</p>
                        <p className="font-semibold truncate sm:whitespace-normal">
                            {client.phone}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <FaIndustry className="text-indigo-500 mt-1 shrink-0" />
                    <div className="text-gray-700 break-words min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-500">Industry</p>
                        <p className="font-semibold truncate sm:whitespace-normal">
                            {client.industry || "N/A"}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <FaMapMarkerAlt className="text-red-500 mt-1 shrink-0" />
                    <div className="text-gray-700 break-words min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-500">Location</p>
                        <p className="font-semibold truncate sm:whitespace-normal">
                            {client.location || "N/A"}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                    <FaGlobe className="text-blue-500 mt-1 shrink-0" />
                    <div className="text-gray-700 break-words min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-500">Social</p>
                        <p className="font-semibold truncate sm:whitespace-normal">
                            {client.social ? (
                                <Link
                                    href={client.social}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline"
                                >
                                    {client.social}
                                </Link>
                            ) : (
                                "N/A"
                            )}
                        </p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-end gap-3 mt-4 border-t border-gray-100 pt-4">
                <button
                    // type="button" data-bs-toggle='modal' data-bs-target='#clientModal'
                    onClick={() => onEdit(client)}
                    className="px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
                >
                    <FaEdit size={18} />
                    <span>Edit</span>
                </button>
                <button
                    onClick={onDelete}
                    className="px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-medium flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
                >
                    <FaTrash size={18} />
                    <span>Delete</span>
                </button>
            </div>
        </div>
    )
}

export default ClientCard;