import request from "@/utils/request";
import { GetUserResponse } from "@/types/user";

enum API {
    USERINFO_URL= "/user",
};

export const getUser = () => {
    return request.get<any, GetUserResponse>(API.USERINFO_URL);
}