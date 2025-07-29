import { AddUserResponse, GetAllUsersResponse, UpdateUserResponse } from "@/types/acl/user";
import { User } from "@/types/user";
import request from "@/utils/request";

enum API {
    GETALLUSER_URL = '/acl/users',
    ADDUSER_URL = '/acl/users/create',
    UPDATEUSER_URL = '/acl/users/update',
}

const aclUserAPI = {
    getAllUsers: (page: number, limit: number) => request.get<any, GetAllUsersResponse>(API.GETALLUSER_URL, { params: { page, limit } }),
    addUser: (data: User) => request.post<User, AddUserResponse>(API.ADDUSER_URL, data),
    updateUser: (data: User) => request.put<User, UpdateUserResponse>(API.UPDATEUSER_URL, data),
}

export default aclUserAPI;