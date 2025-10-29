export interface User{

    id: number;
    fullname: string;
    num_document: number;
    username: string;
    email: string;
    roles: Rol[];
    is_active: number;
    created_at: Date;

}

export interface Rol{

    id: number;
    name_rol: string;

}