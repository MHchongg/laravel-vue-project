import { GetAllUsersResponse } from "@/types/acl/user";
import request from "@/utils/request";

enum API {
    GETALLUSER_URL = '/acl/users',
}

const aclUserAPI = {
    getAllUsers: (page: number, limit: number) => request.get<any, GetAllUsersResponse>(API.GETALLUSER_URL, { params: { page, limit } })
}

export default aclUserAPI;