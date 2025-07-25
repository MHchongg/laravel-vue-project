import { AddAttributeResponse, Attribute, DeleteAttributeResponse, GetAttributeResponse, GetCategoryResponse, UpdateAttributeResponse } from "@/types/product/attribute";
import request from "@/utils/request";

enum API {
    GETCATEGORY_URL = '/category',
    GETATTR_URL = '/attribute',
    ADDATTR_URL = '/attribute/store',
    UPDATEATTR_URL = '/attribute/update',
    DELETEATTR_URL = '/attribute/delete',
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

    getAttribute: (id: number) => {
        return request.get<any, GetAttributeResponse>(API.GETATTR_URL, {
            params: {
                id: id
            }
        });
    },

    addAttribute: (data: Attribute) => request.post<Attribute, AddAttributeResponse>(API.ADDATTR_URL, data),

    updateAttribute: (data: Attribute) => request.put<Attribute, UpdateAttributeResponse>(API.UPDATEATTR_URL, data),

    deleteAttribute: (id: number) => request.delete<any, DeleteAttributeResponse>(`${API.DELETEATTR_URL}/${id}`),
}

export default attributeAPI;