import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLSchema, GraphQLList, GraphQLNonNull, GraphQLEnumType } from "graphql";
import Project from "../models/Project.js";
import Client from "../models/Client.js";


// Client type
const ClientType = new GraphQLObjectType({
    name: "Client",
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        email: { type: GraphQLString },
        industry: { type: GraphQLString },
        location: { type: GraphQLString },
        role: { type: GraphQLString },
        social: { type: GraphQLString },
        phone: { type: GraphQLString },
    }),
});

// Project type
const ProjectType = new GraphQLObjectType({
    name: "Project",
    fields: () => ({
        id: { type: GraphQLID },
        client: {  // relationship type
            type: ClientType,
            resolve(parent, args) {
                return Client.findById(parent.clientId);
            }
        },
        name: { type: GraphQLString },
        description: { type: GraphQLString },
        status: { type: GraphQLString },
        labels: { type: GraphQLString },
        category: { type: GraphQLString },
        avatarUrl: { type: GraphQLString },
        budget: { type: GraphQLString },
        estimates: { type: GraphQLString },
    }),
});

const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        client: {
            type: ClientType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return Client.findById(args.id);
            },
        },
        clients: {
            type: new GraphQLList(ClientType),
            resolve(parent, args) {
                return Client.find();
            },
        },
        project: {
            type: ProjectType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return Project.findById(args.id);
            },
        },
        projects: {
            type: new GraphQLList(ProjectType),
            resolve(parent, args) {
                return Project.find();
            },
        },
    }
});

const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        addClient: {
            type: ClientType,
            args: {
                name: { type: GraphQLNonNull(GraphQLString) },
                email: { type: GraphQLNonNull(GraphQLString) },
                industry: { type: GraphQLNonNull(GraphQLString) },
                location: { type: GraphQLNonNull(GraphQLString) },
                role: { type: GraphQLNonNull(GraphQLString) },
                social: { type: GraphQLString },
                phone: { type: GraphQLNonNull(GraphQLString) },
            },
            resolve(parent, args) {
                const client = new Client({
                    name: args.name,
                    email: args.email,
                    industry: args.industry,
                    location: args.location,
                    role: args.role,
                    social: args.social,
                    phone: args.phone,
                });
                return client.save();
            },
        },
        deleteClient: {
            type: ClientType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
            },
            resolve(parent, args) {
                async function deleteRelatedProjects() {
                    await Project.deleteMany({ clientId: args.id });
                }

                deleteRelatedProjects();

                return Client.findByIdAndDelete(args.id);
            },
        },
        updateClient: {
            type: ClientType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLNonNull(GraphQLString) },
                email: { type: GraphQLNonNull(GraphQLString) },
                industry: { type: GraphQLNonNull(GraphQLString) },
                location: { type: GraphQLNonNull(GraphQLString) },
                role: { type: GraphQLNonNull(GraphQLString) },
                social: { type: GraphQLString },
                phone: { type: GraphQLNonNull(GraphQLString) },
            },
            resolve(parent, args) {
                return Client.findByIdAndUpdate(
                    args.id,
                    {
                        $set: {
                            name: args.name,
                            email: args.email,
                            industry: args.industry,
                            location: args.location,
                            role: args.role,
                            social: args.social,
                            phone: args.phone,
                        },
                    },
                    { new: true }
                );
            },
        },
        addProject: {
            type: ProjectType,
            args: {
                name: { type: GraphQLNonNull(GraphQLString) },
                description: { type: GraphQLNonNull(GraphQLString) },
                labels: { type: GraphQLString },
                category: { type: GraphQLString },
                avatarUrl: { type: GraphQLString },
                budget: { type: GraphQLNonNull(GraphQLString) },
                estimates: { type: GraphQLNonNull(GraphQLString) },
                status: {
                    type: new GraphQLEnumType({
                        name: "ProjectStatus",
                        values: {
                            "new": { value: "Not Started" },
                            "progress": { value: "In Progress" },
                            "completed": { value: "Completed" },
                        },
                    }),
                    defaultValue: "Not Started",
                },
                clientId: { type: GraphQLNonNull(GraphQLID) },
            },
            resolve(parent, args) {
                const project = new Project({
                    name: args.name,
                    description: args.description,
                    status: args.status,
                    labels: args.labels,
                    category: args.category,
                    avatarUrl: args.avatarUrl,
                    budget: args.budget,
                    estimates: args.estimates,
                    clientId: args.clientId,
                });
                return project.save();
            },
        },
        deleteProject: {
            type: ProjectType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
            },
            resolve(parent, args) {
                return Project.findByIdAndDelete(args.id);
            },
        },
        updateProject: {
            type: ProjectType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLNonNull(GraphQLString) },
                description: { type: GraphQLNonNull(GraphQLString) },
                labels: { type: GraphQLString },
                category: { type: GraphQLString },
                avatarUrl: { type: GraphQLString },
                budget: { type: GraphQLString },
                estimates: { type: GraphQLString },
                status: {
                    type: new GraphQLEnumType({
                        name: "ProjectStatusUpdate",
                        values: {
                            "new": { value: "Not Started" },
                            "progress": { value: "In Progress" },
                            "completed": { value: "Completed" },
                        },
                    }),
                },
            },
            resolve(parent, args) {
                return Project.findByIdAndUpdate(
                    args.id,
                    {
                        $set: {
                            name: args.name,
                            description: args.description,
                            labels: args.labels,
                            category: args.category,
                            avatarUrl: args.avatarUrl,
                            budget: args.budget,
                            estimates: args.estimates,
                            status: args.status,
                        },
                    },
                    { new: true }
                );
            },
        }
    },
});

export const CustomGraphQLSchema = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation,
});