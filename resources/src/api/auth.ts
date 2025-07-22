import request from "@/utils/request";
import { LoginForm, LoginResponse, LogoutResponse } from "@/types/auth";

enum API {
    LOGIN_URL = "/login",
    LOGOUT_URL = "/logout",
};

export const login = (data:LoginForm) => {
    return request.post<LoginForm, LoginResponse>(API.LOGIN_URL, data);
};

export const logout = () => {
    return request.post<any, LogoutResponse>(API.LOGOUT_URL);
}