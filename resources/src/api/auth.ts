import request from "@/utils/request";
import { LoginForm, LoginResponse } from "@/types/auth";

enum API {
    LOGIN_URL = "/login",
};

export const login = (data:LoginForm) => {
    return request.post<LoginForm, LoginResponse>(API.LOGIN_URL, data);
};