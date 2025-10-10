import { gql } from '@apollo/client';

export const GET_TASKS = gql`
    query getTasks {
        tasks {
            id
            name
            description
            status
            priority
            loggedHours
            estimatedHours
            tags
            project {
                id
                name
                avatarUrl
            }
            user {
                id
                name
                emai
                avatarUrl
            }
        }
    }
`;

export const GET_TASK = gql`
    query getTask($id: ID!) {
        task(id: $id) {
            id
            name
            description
            status
            priority
            loggedHours
            estimatedHours
            tags
            project {
                id
                name
                avatarUrl
            }
            user {
                id
                name
                email
                avatarUrl
            }
        }
    }
`;
