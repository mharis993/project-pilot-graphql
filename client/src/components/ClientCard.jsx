import { FaEnvelope, FaPhone, FaEdit, FaTrash, FaMapMarkerAlt, FaGlobe, FaIndustry, } from "react-icons/fa";
import { Link } from "react-router-dom";

function ClientCard({ client, onEdit, onDelete }) {
    return (
        <div
            key={client.id}
            className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between w-full max-w-md mx-auto sm:max-w-full overflow-hidden"
        >
            {/* Header */}
            <div className="flex items-center gap-4 mb-5 flex-wrap sm:flex-nowrap">
                <div className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 text-white w-14 h-14 flex items-center justify-center rounded-full text-xl font-bold shadow-md hover:shadow-lg transition-all duration-300 ring-2 ring-white">
                    {client.name.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800 leading-tight truncate sm:whitespace-normal">
                        {client.name}
                    </h2>
                    <p className="text-sm text-gray-500 italic truncate sm:whitespace-normal">{client.role}</p>
                </div>
            </div>

            {/* Details */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 space-y-4 mt-2 border border-gray-100 text-sm sm:text-base">
                {[
                    { icon: <FaEnvelope className="text-blue-500 mt-1 shrink-0" />, label: "Email", value: client.email },
                    { icon: <FaPhone className="text-green-500 mt-1 shrink-0" />, label: "Phone", value: client.phone },
                    { icon: <FaIndustry className="text-indigo-500 mt-1 shrink-0" />, label: "Industry", value: client.industry || "N/A" },
                    { icon: <FaMapMarkerAlt className="text-red-500 mt-1 shrink-0" />, label: "Location", value: client.location || "N/A" },
                    {
                        icon: <FaGlobe className="text-blue-500 mt-1 shrink-0" />,
                        label: "Social",
                        value: client.social ? (
                            <Link
                                to={client.social}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 font-semibold hover:underline break-all"
                            >
                                {client.social}
                            </Link>
                        ) : (
                            "N/A"
                        ),
                    },
                ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
                        {item.icon}
                        <div className="text-gray-700 break-words min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-gray-500">{item.label}</p>
                            <p className="font-semibold break-words">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-end gap-3 mt-5 border-t border-gray-100 pt-4">
                <button
                    onClick={() => onEdit(client)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-600 font-medium flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
                >
                    <FaEdit size={18} />
                    <span>Edit</span>
                </button>
                <button
                    onClick={onDelete}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-600 font-medium flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
                >
                    <FaTrash size={18} />
                    <span>Delete</span>
                </button>
            </div>
        </div>
    );
}

export default ClientCard;