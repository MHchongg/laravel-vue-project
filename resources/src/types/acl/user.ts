import { User } from "../user";

export interface GetAllUsersResponse {
    message: string,
    data: {
        records: User[],
        total: number,
    }
}