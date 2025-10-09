import { gql } from '@apollo/client';

export const GET_PROJECTS = gql`
    query getProjects {
        projects {
            id
            name
            status
            description
            labels
            category
            avatarUrl
            budget
            estimates
            client {
                id
                name
                email
                phone
                location
                role
                social
                industry
            }
        }
    }
`;

export const GET_PROJECT = gql`
    query getProject($id: ID!) {
        project(id: $id) {
            id
            name
            description
            labels
            category
            avatarUrl
            budget
            estimates
            status
            client {
                id
                name
                email
                phone
                location
                role
                social
                industry
            }
        }
    }
`;