import { User } from "../../auth/interfaces/user.interface";

export interface ProjectsResponse {
    count:    number;
    pages:    number;
    projects: Project[];
}

export interface Project {
    id:            number;
    title:         string;
    description:   string;
    is_active:     number;
    created_at:    Date;
    owner:         User;
    columns:       Column[];
    collaborators: Collaborator[];
}

export interface Collaborator {
    id:        number;
    joined_at: Date;
    user:      User;
}

export interface Role {
    id:       number;
    name_rol: string;
}

export interface Column {
    id:         number;
    title:      string;
    is_active:  number;
    created_at: Date;
}
