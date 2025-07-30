import { Role } from "../user"

export interface RoleDetail extends Role {
    created_at? : Date | null,
    updated_at?: Date | null,
}

export interface GetAllRolesResponse {
    message: string,
    data: {
        records: RoleDetail[],
        total: number,
    }
}

export interface UpdateUserRoleData {
    roles: number[],
    user_id: number,
}

export interface UpdateUserRoleResponse {
    message: string,
}

export interface AddRoleResponse {
    message: string,
}

export interface UpdateRoleResponse {
    message: string,
}