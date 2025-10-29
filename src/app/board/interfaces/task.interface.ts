import { User } from "../../auth/interfaces/user.interface";
import { Project } from "../../project/interfaces/project.interface";

export interface Task {
    id:            number;
    title:         string;
    description:   null;
    status:        string;
    create_at:     Date;
    update_at:     Date;
    is_active:     number;
    project:       Project;
    user_created:  User;
    user_assigned: User;
}