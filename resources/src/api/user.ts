import request from "@/utils/request";
import { GetUserResponse } from "@/types/user";

enum API {
    USERINFO_URL= "/user",
};

const userAPI = {
    getUser: () => request.get<any, GetUserResponse>(API.USERINFO_URL),
}

export default userAPI;