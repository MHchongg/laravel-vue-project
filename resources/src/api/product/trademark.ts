import { GetTrademarkResponse } from "@/types/product/trademark";
import request from "@/utils/request";

enum API {
    TRADEMARK_URL = '/trademark'
}

const tradeMarkAPI = {
    getTradeMark: (page: number, limit: number) => request.get<any, GetTrademarkResponse>(`${API.TRADEMARK_URL}?page=${page}&limit=${limit}`),
}

export default tradeMarkAPI;