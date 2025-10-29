import { Project } from "../../project/interfaces/project.interface";

export interface ColumnBoardResponse {
    columns: Column[];
}

export interface Column {
    id:         number;
    title:      string;
    is_active:  number;
    created_at: Date;
    project: Project;
}
