import { FaTrash } from 'react-icons/fa';
import { DELETE_CLIENT } from '../mutations/clientMutations';
import { useMutation } from '@apollo/client/react';
import { GET_CLIENTS } from '../Queries/clientQueries';

function ClientRow({ client }) {
    const [ deleteClient ] = useMutation(DELETE_CLIENT, {
        variables: { id: client.id },
        update(cache, { data: { deleteClient } }) {
            const { clients } = cache.readQuery({ query: GET_CLIENTS });
            cache.writeQuery({
                query: GET_CLIENTS,
                data: { clients: clients.filter(client => client.id !== deleteClient.id) }
            });
        }
        // refetchQueries: [{ query: GET_CLIENTS }] // refetch all queries (can slow down the app)
    });

    return (
        <tr key={client.id}>
            <td>{client.name}</td>
            <td>{client.email}</td>
            <td>{client.phone}</td>
            <td>
                <button onClick={deleteClient} className='btn btn-danger btn-sm'>
                    <FaTrash /> Delete
                </button>
            </td>
        </tr>
    )
}

export default ClientRow;