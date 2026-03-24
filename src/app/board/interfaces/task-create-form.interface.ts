import { User } from "../../auth/interfaces/user.interface";
import { Project } from "../../project/interfaces/project.interface";

export interface TaskCreateForm {
    title:         string;
    status:        string;
    id_project:       number;
    id_column:       number;
}