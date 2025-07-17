import request from "@/utils/request";
import { GetUserResponse, LoginForm, LoginResponse } from "@/types/user";

enum API {
    LOGIN_URL = "/user/login",
    USERINFO_URL= "/user/info",
};

export const login = async (data:LoginForm) => {
    const response = await request.post<LoginForm, LoginResponse>(API.LOGIN_URL, data);
};

export const getUser = async () => {
    const response = await request.get<any, GetUserResponse>(API.USERINFO_URL);
}