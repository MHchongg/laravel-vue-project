export interface User {
    id: number | null,
    email: string,
    name: string,
    created_at?: Date | null,
}

export interface UserState {
    user: User,
}

export interface GetUserResponse {
    message: string,
    user: User,
}