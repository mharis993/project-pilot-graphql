import { gql } from '@apollo/client';

export const ADD_CLIENT = gql`
    mutation addClient($name: String!, $email: String!, $industry: String!, $location: String!, $role: String!, $social: String!, $phone: String!) {
        addClient(name: $name, email: $email, industry: $industry, location: $location, role: $role, social: $social, phone: $phone) {
            id
            name
            email
            industry
            location
            role
            social
            phone
        }
    }
`;

export const DELETE_CLIENT = gql`
    mutation deleteClient($id: ID!) {
        deleteClient(id: $id) {
            id
            name
            email
            industry
            location
            role
            social
            phone
        }
    }
`;

export const UPDATE_CLIENT = gql`
    mutation updateClient($id: ID!, $name: String!, $email: String!, $industry: String!, $location: String!, $role: String!, $social: String!, $phone: String!) {
        updateClient(id: $id, name: $name, email: $email, industry: $industry, location: $location, role: $role, social: $social, phone: $phone) {
            id
            name
            email
            industry
            location
            role
            social
            phone
        }
    }
`;
