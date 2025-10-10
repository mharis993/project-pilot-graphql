import { gql } from '@apollo/client';

export const GET_USERS = gql`
    query getUsers {
        users {
            id
            name
            email
            title
            location
            bio
            git
            avatarUrl
        }
    }
`;

export const GET_USER = gql`
    query getUser($id: ID!) {
        user(id: $id) {
            id
            name
            email
            password
            title
            location
            bio
            git
            avatarUrl
        }
    }
`;