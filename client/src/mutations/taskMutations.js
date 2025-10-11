import { gql } from '@apollo/client';

export const ADD_TASK = gql`
    mutation addTask($name: String!, $description: String, $status: TaskStatus!, $priority: TaskPriority!, $loggedHours: String, $estimatedHours: String, $tags: String, $projectId: ID!, $userId: ID) {
        addTask(name: $name, description: $description, status: $status, priority: $priority, loggedHours: $loggedHours, estimatedHours: $estimatedHours, tags: $tags, projectId: $projectId, userId: $userId) {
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

export const DELETE_TASK = gql`
    mutation deleteTask($id: ID!) {
        deleteTask(id: $id) {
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

export const UPDATE_TASK = gql`
    mutation updateTask($id: ID!, $name: String!, $description: String, $status: TaskStatusUpdate, $priority: TaskPriorityUpdate, $loggedHours: String, $estimatedHours: String, $tags: String, $userId: ID, $projectId: ID!) {
        updateTask(id: $id, name: $name, description: $description, status: $status, priority: $priority, loggedHours: $loggedHours, estimatedHours: $estimatedHours, tags: $tags, userId: $userId, projectId: $projectId) {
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
