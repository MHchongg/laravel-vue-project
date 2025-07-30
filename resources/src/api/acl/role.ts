import { AddRoleResponse, DeleteRoleResponse, GetAllPermissionsResponse, GetAllRolesResponse, UpdateRolePermissionData, UpdateRolePermissionResponse, UpdateRoleResponse, UpdateUserRoleData, UpdateUserRoleResponse } from "@/types/acl/role";
import { Role } from "@/types/user";
import request from "@/utils/request";

enum API {
    GETALLROLES_URL = '/acl/roles',
    UPDATEUSERROLE_URL = '/acl/user/role/update',
    ADDROLE_URL = '/acl/role/create',
    UPDATEROLE_URL = '/acl/role/update',
    GETALLPERMISSIONS_URL = '/acl/permissions',
    UPDATEROLEPERMISSION_URL = '/acl/role/permissions/update',
    DELETEROLE_URL = '/acl/role/delete',
}

const aclRoleAPI = {
    getAllRoles: (page?: number, limit?: number, name?: string) => request.get<any, GetAllRolesResponse>(API.GETALLROLES_URL, { params: { page, limit, name } }),
    updateUserRole: (data: UpdateUserRoleData) => request.put<UpdateUserRoleData, UpdateUserRoleResponse>(API.UPDATEUSERROLE_URL, data),
    addRole: (data: Role) => request.post<Role, AddRoleResponse>(API.ADDROLE_URL, data),
    updateRole: (data: Role) => request.patch<Role, UpdateRoleResponse>(API.UPDATEROLE_URL, data),
    getAllPermissions: (page?: number, limit?: number, name?: string, role_id?: number) => request.get<any, GetAllPermissionsResponse>(API.GETALLPERMISSIONS_URL, { params: { page, limit, name, role_id } }),
    updateRolePermissions: (data: UpdateRolePermissionData) => request.put<UpdateRolePermissionData, UpdateRolePermissionResponse>(API.UPDATEROLEPERMISSION_URL, data),
    deleteRole: (id: number) => request.delete<any, DeleteRoleResponse>(`${API.DELETEROLE_URL}/${id}`),
}

export default aclRoleAPI;