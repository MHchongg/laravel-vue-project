import request from "@/utils/request";
import { LoginForm, LoginResponse, LogoutResponse } from "@/types/auth";

enum API {
    LOGIN_URL = "/login",
    LOGOUT_URL = "/logout",
};

const authAPI = {
    login: (data:LoginForm) => request.post<LoginForm, LoginResponse>(API.LOGIN_URL, data),
    logout: () => request.post<any, LogoutResponse>(API.LOGOUT_URL),
}

export default authAPI;