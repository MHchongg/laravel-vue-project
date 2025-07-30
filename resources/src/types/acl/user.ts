import { User } from "../user";

export interface GetAllUsersResponse {
    message: string,
    data: {
        records: User[],
        total: number,
    }
}

export interface AddUserResponse {
    message: string,
}

export interface UpdateUserResponse {
    message: string,
}

export interface DeleteUserResponse {
    message: string,
}