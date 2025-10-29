export interface UserResponse {
    count: number;
    pages: number;
    users: User[];
}

export interface User {
    id:           number;
    fullname:     string;
    num_document: string;
    username:     string;
    email:        string;
    is_active:    number;
    created_at:   Date;
    roles:        Role[];
}

export interface Role {
    id:       number;
    name_rol: string;
}
