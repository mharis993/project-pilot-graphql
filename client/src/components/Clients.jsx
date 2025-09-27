import { useQuery } from "@apollo/client/react";
import ClientRow from './ClientRow';
import { GET_CLIENTS } from "../Queries/clientQueries";
import Spinner from "./Spinner";

function Clients() {
    const { loading, error, data } = useQuery(GET_CLIENTS);

    if (loading) return <Spinner />;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <>
            {!error && !loading && (
                <table className='table table-hover mt-3'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.clients.map((client) => <ClientRow key={client.id} client={client} />)}
                    </tbody>
                </table>
            )}
        </>
    );
}

export default Clients;