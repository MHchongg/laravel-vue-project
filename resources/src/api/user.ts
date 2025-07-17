import request from "@/utils/request";
import { GetUserResponse } from "@/types/user";

enum API {
    USERINFO_URL= "/user/info",
};

export const getUser = async () => {
    const response = await request.get<any, GetUserResponse>(API.USERINFO_URL);
}