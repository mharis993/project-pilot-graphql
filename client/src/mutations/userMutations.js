import { gql } from '@apollo/client';

export const ADD_USER = gql`
    mutation addUser($name: String!, $email: String!, $password: String!, $title: String, $location: String, $bio: String, $git: String, $avatarUrl: String!) {
        addUser(name: $name, email: $email, password: $password, title: $title, location: $location, bio: $bio, git: $git, avatarUrl: $avatarUrl) {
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

export const DELETE_USER = gql`
    mutation deleteUser($id: ID!) {
        deleteUser(id: $id) {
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

export const UPDATE_USER = gql`
    mutation updateUser($id: ID!, $name: String!, $email: String!, $password: String, $title: String, $location: String, $bio: String, $git: String, $avatarUrl: String) {
        updateUser(id: $id, name: $name, email: $email, password: $password, title: $title, location: $location, bio: $bio, git: $git, avatarUrl: $avatarUrl) {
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

export const LOGIN_USER = gql`
    mutation login($email: String!, $password: String!) {
        login(email: $email, password: $password) {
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

export const LOGOUT_USER = gql`
    mutation {
        logout
    }
`;