export interface Role {
    id?: number,
    name: string,
}

export interface User {
    id: number | null,
    email: string,
    name: string,
    created_at?: Date | null,
    updated_at?: Date | null,
    roles?: Role[],
}

export interface UserState {
    user: User,
}

export interface GetUserResponse {
    message: string,
    user: User,
}