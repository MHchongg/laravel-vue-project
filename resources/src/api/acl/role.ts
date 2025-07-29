import { GetAllRolesResponse, UpdateUserRoleData, UpdateUserRoleResponse } from "@/types/acl/role";
import request from "@/utils/request";

enum API {
    GETALLROLES_URL = '/acl/roles',
    UPDATEUSERROLE_URL = '/acl/user/role/update'
}

const aclRoleAPI = {
    getAllRoles: () => request.get<any, GetAllRolesResponse>(API.GETALLROLES_URL),
    updateRole: (data: UpdateUserRoleData) => request.put<UpdateUserRoleData, UpdateUserRoleResponse>(API.UPDATEUSERROLE_URL, data),
}

export default aclRoleAPI;