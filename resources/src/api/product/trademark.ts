import { AddTrademarkResponse, GetTrademarkResponse, UpdateTrademarkResponse, Trademark, DeleteTrademarkResponse } from "@/types/product/trademark";
import request from "@/utils/request";

enum API {
    TRADEMARK_URL = '/trademark',
    ADDTRADEMARK_URL = '/trademark/store',
    UPDATETRADEMARK_URL = '/trademark/update',
    DELETETRADEMARK_URL = '/trademark/delete'
}

const tradeMarkAPI = {
    getTradeMark: (page: number, limit: number) => request.get<any, GetTrademarkResponse>(`${API.TRADEMARK_URL}?page=${page}&limit=${limit}`),
    addTradeMark: (data: Trademark) => request.post<Trademark, AddTrademarkResponse>(API.ADDTRADEMARK_URL, data),
    updateTradeMark: (data: Trademark) => request.put<Trademark, UpdateTrademarkResponse>(API.UPDATETRADEMARK_URL, data),
    deleteTradeMark: (id: number) => request.delete<any, DeleteTrademarkResponse>(`${API.DELETETRADEMARK_URL}/${id}`),
}

export default tradeMarkAPI;