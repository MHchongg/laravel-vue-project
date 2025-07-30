import { AddUserResponse, DeleteUserResponse, GetAllUsersResponse, UpdateUserResponse } from "@/types/acl/user";
import { User } from "@/types/user";
import request from "@/utils/request";

enum API {
    GETALLUSER_URL = '/acl/users',
    ADDUSER_URL = '/acl/users/create',
    UPDATEUSER_URL = '/acl/users/update',
    DELETEUSER_URL = '/acl/user/delete',
}

const aclUserAPI = {
    getAllUsers: (page: number, limit: number, name: string) => request.get<any, GetAllUsersResponse>(API.GETALLUSER_URL, { params: { page, limit, name } }),
    addUser: (data: User) => request.post<User, AddUserResponse>(API.ADDUSER_URL, data),
    updateUser: (data: User) => request.put<User, UpdateUserResponse>(API.UPDATEUSER_URL, data),
    deleteUsers: (user_ids: number[]) => request.post<number[], DeleteUserResponse>(API.DELETEUSER_URL, { user_ids }),
}

export default aclUserAPI;