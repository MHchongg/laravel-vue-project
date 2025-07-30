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

export interface Permission {
    id?: number,
    name: string,
    created_at?: Date | null,
    updated_at?: Date | null,
    checked?: boolean,
}

export interface GetAllPermissionsResponse {
    message: string,
    data: {
        records: Permission[],
        total: number,
    }
}

export interface UpdateRolePermissionData {
    role_id: number,
    permission_ids: number[]
}

export interface UpdateRolePermissionResponse {
    message: string
}

export interface DeleteRoleResponse {
    message: string,
}