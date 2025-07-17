import request from "@/utils/request";
import { LoginForm, LoginResponse } from "@/types/auth";

enum API {
    LOGIN_URL = "/user/login",
};

export const login = async (data:LoginForm) => {
    const response = await request.post<LoginForm, LoginResponse>(API.LOGIN_URL, data);
};