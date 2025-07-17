export interface User {
    id: number,
    email: string,
    name: string,
    created_at?: Date,
}

export interface GetUserResponse {
    message: string,
    user: User,
}