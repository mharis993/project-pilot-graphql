import { useMutation } from '@apollo/client/react';
import { useState } from 'react'
import { DELETE_PROJECT } from '../mutations/projectMutations';
import { GET_PROJECTS } from '../Queries/projectQueries';
import EditProjectModal from './EditProjectModal';
import ConfirmDelete from './ConfirmDelete';
import { FaPencilAlt, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function EditDeleteProject({ project }) {
    const [showEditModal, setShowEditModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const navigate = useNavigate();

    const [deleteProject] = useMutation(DELETE_PROJECT, {
        variables: { id: project?.id },
        onCompleted: () => navigate('/projects'),
        refetchQueries: [{ query: GET_PROJECTS }]
    });

    return (
        <>
            <div className="flex justify-end items-center gap-3">
                <button
                    onClick={() => setShowEditModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:from-teal-600 hover:to-teal-700 shadow-md hover:shadow-lg transition-all"
                >
                    <FaPencilAlt size={14} />
                    Edit Project
                </button>

                <button
                    onClick={() => setShowConfirmModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg hover:from-rose-600 hover:to-rose-700 shadow-md hover:shadow-lg transition-all"
                >
                    <FaTrash size={14} />
                    Delete Project
                </button>
            </div>

            <EditProjectModal
                show={showEditModal}
                onClose={() => setShowEditModal(false)}
                project={{...project, clientId: project?.client?.id}}
            />

            <ConfirmDelete
                open={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={deleteProject}
                confirmMessage={`Are you sure you want to delete ${project?.name}?`}
            />
        </>
    )
}

export default EditDeleteProject;