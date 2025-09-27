import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import { GET_CLIENT } from "../Queries/clientQueries";
import Spinner from "../components/Spinner";

function Client() {
    const { id } = useParams();
    const { loading, error, data } = useQuery(GET_CLIENT, { variables: { id } });

    if (loading) return <Spinner />;

    if (error) return <p>{`Error! ${error.message}`}</p>;

    return (
        <>
            <div className="card mt-3 mb-3 p-3 bg-secondary text-white">
                <div className="card-body">
                    <h3 className="card-title">
                        CLIENT: <strong>{data.client.name}</strong>
                    </h3>
                    <p className="card-text">
                        EMAIL: <strong>{data.client.email}</strong>
                    </p>
                    <p className="card-text">
                        PHONE: <strong>{data.client.phone}</strong>
                    </p>
                </div>
            </div>
        </>
    )
}

export default Client;