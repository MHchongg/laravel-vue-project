export interface LoginForm {
    email: string,
    password: string,
}

export interface LoginResponse {
    message: string,
    token: string,
}

interface User {
    id: number,
    email: string,
    name: string,
    created_at: Date,
}

export interface GetUserResponse {
    message: string,
    user: User,
}