import { useMutation, useQuery } from "@apollo/client/react";
import { useState } from "react";
import { FaList } from "react-icons/fa";
import { GET_PROJECTS } from "../Queries/projectQueries";
import { GET_CLIENTS } from "../Queries/clientQueries";
import { ADD_PROJECT } from "../mutations/projectMutations";


function AddProjectModal() {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('new');
    const [clientId, setClientId] = useState('');

    const { loading, error, data } = useQuery(GET_CLIENTS);

    const [addProject] = useMutation(ADD_PROJECT, {
        variables: { name, description, status, clientId },
        update(cache, { data: { addProject } }) {
            const { projects } = cache.readQuery({ query: GET_PROJECTS });
            cache.writeQuery({
                query: GET_PROJECTS,
                data: { projects: [...projects, addProject] }
            });
        }
    });

    function onSubmit(event) {
        event.preventDefault();

        if (name.trim() === '' || description.trim() === '' || status.trim() === '') return alert('Please fill in all fields');

        addProject();

        setName('');
        setDescription('');
        setStatus('new');
        setClientId('');
    }

    if (loading) return null;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <>
            <button type='button' className='btn btn-primary' data-bs-toggle='modal' data-bs-target='#addProjectModal'>
                <div className='d-flex align-items-center'>
                    <FaList className='icon' />
                    <div>Add Project</div>
                </div>
            </button>

            <div className='modal fade' id='addProjectModal' aria-labelledby='addProjectModalLabel' aria-hidden='true'>
                <div className='modal-dialog'>
                    <div className='modal-content'>
                        <div className='modal-header'>
                            <h5 className='modal-title' id='addProjectModalLabel'>
                                Add Project
                            </h5>
                            <button
                                type='button'
                                className='btn-close'
                                data-bs-dismiss='modal'
                                aria-label='Close'
                            ></button>
                        </div>
                        <div className='modal-body'>
                            <form onSubmit={onSubmit}>
                                <div className='mb-3'>
                                    <label className='form-label'>Name</label>
                                    <input
                                        type='text'
                                        className='form-control'
                                        id='name'
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className='mb-3'>
                                    <label className='form-label'>Descriprion</label>
                                    <textarea
                                        className='form-control'
                                        id='description'
                                        required
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    ></textarea>
                                </div>
                                <div className='mb-3'>
                                    <label className='form-label'>Status</label>
                                    <select
                                        id='status'
                                        className='form-select'
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value='new'>Not Started</option>
                                        <option value='progress'>In Progress</option>
                                        <option value='completed'>Completed</option>
                                    </select>
                                </div>
                                <div className='mb-3'>
                                    <label className='form-label'>Client</label>
                                    <select
                                        id='clientId'
                                        className='form-select'
                                        value={clientId}
                                        onChange={(e) => setClientId(e.target.value)}
                                    >
                                        <option value=''>Select Client</option>
                                        {data.clients.map((client) => (
                                            <option key={client.id} value={client.id}>
                                                {client.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button type='submit' data-bs-dismiss='modal' className='btn btn-primary'>
                                    Submit
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddProjectModal;