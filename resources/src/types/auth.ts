export interface LoginForm {
    email: string,
    password: string,
}

export interface LoginResponse {
    message: string,
    token: string,
}

export interface AuthState {
    token: string | null,
}

export interface LogoutResponse {
    message: string,
}