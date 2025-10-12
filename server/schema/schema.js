import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLSchema, GraphQLList, GraphQLNonNull, GraphQLEnumType, GraphQLBoolean } from 'graphql';
import Project from '../models/Project.js';
import Client from '../models/Client.js';
import User from '../models/User.js';
import Task from '../models/Task.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Client type
const ClientType = new GraphQLObjectType({
    name: 'Client',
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

// User type
const UserType = new GraphQLObjectType({
    name: 'User',
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        email: { type: GraphQLString },
        password: { type: GraphQLString },
        title: { type: GraphQLString },
        location: { type: GraphQLString },
        bio: { type: GraphQLString },
        git: { type: GraphQLString },
        avatarUrl: { type: GraphQLString },
    }),
});

// Project type
const ProjectType = new GraphQLObjectType({
    name: 'Project',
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

// Task type
const TaskType = new GraphQLObjectType({
    name: 'Task',
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        description: { type: GraphQLString },
        status: { type: GraphQLString },
        priority: { type: GraphQLString },
        loggedHours: { type: GraphQLString },
        estimatedHours: { type: GraphQLString },
        tags: { type: GraphQLString },
        user: {  // relationship type
            type: UserType,
            resolve(parent, args) {
                return User.findById(parent.userId);
            }
        },
        project: {  // relationship type
            type: ProjectType,
            resolve(parent, args) {
                return Project.findById(parent.projectId);
            }
        },
    }),
});

const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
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
        user: {
            type: UserType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return User.findById(args.id);
            },
        },
        users: {
            type: new GraphQLList(UserType),
            resolve(parent, args) {
                return User.find();
            },
        },
        task: {
            type: TaskType,
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return Task.findById(args.id);
            },
        },
        tasks: {
            type: new GraphQLList(TaskType),
            resolve(parent, args) {
                return Task.find();
            },
        },
        projectTasks: {
            type: new GraphQLList(TaskType),
            args: { id: { type: GraphQLID } },
            resolve(parent, args) {
                return Task.find({ projectId: args.id });
            },
        },
    }
});

const Mutation = new GraphQLObjectType({
    name: 'Mutation',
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
                        name: 'ProjectStatus',
                        values: {
                            'new': { value: 'Not Started' },
                            'progress': { value: 'In Progress' },
                            'completed': { value: 'Completed' },
                        },
                    }),
                    defaultValue: 'Not Started',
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
                async function deleteRelatedTasks() {
                    await Task.deleteMany({ projectId: args.id });
                }
                // Delete all tasks associated with the project
                deleteRelatedTasks();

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
                        name: 'ProjectStatusUpdate',
                        values: {
                            'new': { value: 'Not Started' },
                            'progress': { value: 'In Progress' },
                            'completed': { value: 'Completed' },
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
        },
        addUser: {
            type: UserType,
            args: {
                name: { type: GraphQLNonNull(GraphQLString) },
                email: { type: GraphQLNonNull(GraphQLString) },
                password: { type: GraphQLNonNull(GraphQLString) },
                title: { type: GraphQLString },
                location: { type: GraphQLString },
                bio: { type: GraphQLString },
                git: { type: GraphQLString },
                avatarUrl: { type: GraphQLString },
            },
            async resolve(parent, args) {
                const salt = await bcrypt.genSalt(12);
                const hashedPassword = await bcrypt.hash(args.password, salt);

                const user = new User({
                    name: args.name,
                    email: args.email,
                    password: hashedPassword,
                    title: args.title,
                    location: args.location,
                    bio: args.bio,
                    git: args.git,
                    avatarUrl: args.avatarUrl,
                });
                return user.save();
            },
        },
        deleteUser: {
            type: UserType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
            },
            resolve(parent, args) {
                return User.findByIdAndDelete(args.id);
            },
        },
        updateUser: {
            type: UserType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLNonNull(GraphQLString) },
                email: { type: GraphQLNonNull(GraphQLString) },
                password: { type: GraphQLString },
                title: { type: GraphQLString },
                location: { type: GraphQLString },
                bio: { type: GraphQLString },
                git: { type: GraphQLString },
                avatarUrl: { type: GraphQLString },
            },
            async resolve(parent, args) {
                let password = args.password;
                // Hash password
                if (args.password) {
                    const salt = await bcrypt.genSalt(12);
                    password = await bcrypt.hash(args.password, salt);
                }

                return User.findByIdAndUpdate(
                    args.id,
                    {
                        $set: {
                            name: args.name,
                            email: args.email,
                            password: password,
                            title: args.title,
                            location: args.location,
                            bio: args.bio,
                            git: args.git,
                            avatarUrl: args.avatarUrl,
                        },
                    },
                    { new: true }
                );
            },
        },
        login: {
            type: UserType,
            args: {
                email: { type: GraphQLNonNull(GraphQLString) },
                password: { type: GraphQLNonNull(GraphQLString) },
            },
            async resolve(parent, args, { res }) {
                const user = await User.findOne({ email: args.email });
                // Check if user exists
                if (!user) {
                    throw new Error('User not found');
                }
                // Check if password is correct
                const isPasswordValid = await bcrypt.compare(args.password, user.password);
                // Check if password is correct
                if (!isPasswordValid) throw new Error('Invalid password');

                // Generate tokens
                const accessToken = jwt.sign(
                    { userId: user._id },
                    process.env.ACCESS_TOKEN_SECRET,
                    { expiresIn: "15m" }
                );

                const refreshToken = jwt.sign(
                    { userId: user._id },
                    process.env.REFRESH_TOKEN_SECRET,
                    { expiresIn: "7d" }
                );

                // Store tokens in HTTP-only cookies
                res.cookie("access_token", accessToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "Strict",
                    maxAge: 15 * 60 * 1000,
                });

                res.cookie("refresh_token", refreshToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "Strict",
                    maxAge: 7 * 24 * 60 * 60 * 1000,
                });
                return user;
            },
        },
        logout: {
            type: GraphQLBoolean,
            resolve(parent, args, { res }) {
                try {
                    // Clear authentication cookies
                    res.clearCookie("access_token", {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "Strict",
                    });
                    res.clearCookie("refresh_token", {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "Strict",
                    });

                    return true;
                } catch (err) {
                    console.log("Logout failed:", err);
                    return false;
                }
            },
        },
        addTask: {
            type: TaskType,
            args: {
                name: { type: GraphQLNonNull(GraphQLString) },
                description: { type: GraphQLString },
                status: {
                    type: new GraphQLEnumType({
                        name: 'TaskStatus',
                        values: {
                            'new': { value: 'Not Started' },
                            'todo': { value: 'To Do' },
                            'progress': { value: 'In Progress' },
                            'review': { value: 'In Review' },
                            'qa': { value: 'QA' },
                            'completed': { value: 'Completed' },
                        },
                    }),
                    defaultValue: 'Not Started',
                },
                priority: {
                    type: new GraphQLEnumType({
                        name: 'TaskPriority',
                        values: {
                            'low': { value: 'Low' },
                            'medium': { value: 'Medium' },
                            'high': { value: 'High' },
                        },
                    }),
                    defaultValue: 'Low',
                },
                loggedHours: { type: GraphQLString },
                estimatedHours: { type: GraphQLString },
                tags: { type: GraphQLString },
                projectId: { type: GraphQLNonNull(GraphQLID) },
                userId: { type: GraphQLID },
            },
            resolve(parent, args) {
                const task = new Task({
                    name: args.name,
                    description: args.description,
                    status: args.status,
                    priority: args.priority,
                    loggedHours: args.loggedHours,
                    estimatedHours: args.estimatedHours,
                    tags: args.tags,
                    projectId: args.projectId,
                    userId: args.userId,
                });
                return task.save();
            },
        },
        deleteTask: {
            type: TaskType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
            },
            resolve(parent, args) {
                return Task.findByIdAndDelete(args.id);
            },
        },
        updateTask: {
            type: TaskType,
            args: {
                id: { type: GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLNonNull(GraphQLString) },
                description: { type: GraphQLString },
                status: {
                    type: new GraphQLEnumType({
                        name: 'TaskStatusUpdate',
                        values: {
                            'new': { value: 'Not Started' },
                            'todo': { value: 'To Do' },
                            'progress': { value: 'In Progress' },
                            'review': { value: 'In Review' },
                            'qa': { value: 'QA' },
                            'completed': { value: 'Completed' },
                        },
                    }),
                    defaultValue: 'Not Started',
                },
                priority: {
                    type: new GraphQLEnumType({
                        name: 'TaskPriorityUpdate',
                        values: {
                            'low': { value: 'Low' },
                            'medium': { value: 'Medium' },
                            'high': { value: 'High' },
                        },
                    }),
                    defaultValue: 'Low',
                },
                loggedHours: { type: GraphQLString },
                estimatedHours: { type: GraphQLString },
                tags: { type: GraphQLString },
                projectId: { type: GraphQLNonNull(GraphQLID) },
                userId: { type: GraphQLID },
            },
            resolve(parent, args) {
                return Task.findByIdAndUpdate(
                    args.id,
                    {
                        $set: {
                            name: args.name,
                            description: args.description,
                            status: args.status,
                            priority: args.priority,
                            loggedHours: args.loggedHours,
                            estimatedHours: args.estimatedHours,
                            tags: args.tags,
                            projectId: args.projectId,
                            userId: args.userId,
                        },
                    },
                    { new: true }
                );
            },
        },
    },
});

export const CustomGraphQLSchema = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation,
});