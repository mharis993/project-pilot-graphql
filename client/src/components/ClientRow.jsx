import { FaEye, FaTrash } from 'react-icons/fa';
import { DELETE_CLIENT } from '../mutations/clientMutations';
import { useMutation } from '@apollo/client/react';
import { GET_CLIENTS } from '../Queries/clientQueries';
import { Link } from 'react-router-dom';
import { GET_PROJECTS } from '../Queries/projectQueries';

function ClientRow({ client }) {
    const [deleteClient] = useMutation(DELETE_CLIENT, {
        variables: { id: client.id },
        // update(cache, { data: { deleteClient } }) {
        //     const { clients } = cache.readQuery({ query: GET_CLIENTS });
        //     cache.writeQuery({
        //         query: GET_CLIENTS,
        //         data: { clients: clients.filter(client => client.id !== deleteClient.id) }
        //     });
        // }
        refetchQueries: [{ query: GET_CLIENTS }, { query: GET_PROJECTS }] // refetch all queries (can slow down the app)
    });

    return (
        <tr key={client.id}>
            <td>{client.name}</td>
            <td>{client.email}</td>
            <td>{client.phone}</td>
            <td>
                <Link to={`/clients/${client.id}`} className='btn btn-info btn-sm me-2'>
                    <FaEye className='icon' />
                </Link>
                <button onClick={deleteClient} className='btn btn-danger btn-sm'>
                    <FaTrash className='icon' />
                </button>
            </td>
        </tr>
    )
}

export default ClientRow;