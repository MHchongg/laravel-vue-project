import { Role } from "../user"

export interface GetAllRolesResponse {
    message: string,
    data: {
        roles: Role[],
    }
}

export interface UpdateUserRoleData {
    roles: number[],
    user_id: number,
}

export interface UpdateUserRoleResponse {
    message: string,
}