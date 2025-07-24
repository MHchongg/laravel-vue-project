import { GetCategoryResponse } from "@/types/product/attribute";
import request from "@/utils/request";

enum API {
    GETCATEGORY_URL = '/category',
}

const attributeAPI = {
    getCategory: (c1ID: number | null, c2ID: number | null, c3ID: number | null) => {
        return request.get<any, GetCategoryResponse>(API.GETCATEGORY_URL, {
            params: {
                c1ID,
                c2ID,
                c3ID
            }
        });
    },
}

export default attributeAPI;