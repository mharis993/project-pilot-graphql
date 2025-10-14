import { gql } from '@apollo/client';

export const ADD_PROJECT = gql`
    mutation addProject($name: String!, $description: String!, $status: ProjectStatus!, $clientId: ID!, $labels: String!, $category: String!, $avatarUrl: String!, $budget: String!, $estimates: String!) {
        addProject(name: $name, description: $description, status: $status, clientId: $clientId, labels: $labels, category: $category, avatarUrl: $avatarUrl, budget: $budget, estimates: $estimates) {
            id
            name
            description
            status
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
            }
        }
    }
`;

export const DELETE_PROJECT = gql`
    mutation deleteProject($id: ID!) {
        deleteProject(id: $id) {
            id
            name
            description
            status
            client {
                id
                name
                email
                phone
            }
        }
    }
`;

export const UPDATE_PROJECT = gql`
    mutation updateProject($id: ID!, $name: String!, $description: String!, $status: ProjectStatusUpdate!, $clientId: ID!, $labels: String!, $category: String!, $avatarUrl: String!, $budget: String!, $estimates: String!) {
        updateProject(id: $id, name: $name, description: $description, status: $status, clientId: $clientId, labels: $labels, category: $category, avatarUrl: $avatarUrl, budget: $budget, estimates: $estimates) {
            id
            name
            description
            status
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
            }
        }
    }
`;