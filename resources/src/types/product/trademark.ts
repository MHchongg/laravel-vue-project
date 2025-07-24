export interface Trademark {
    id?: number,
    name: string,
    logo: string,
    created_at?: Date,
    updated_at?: Date,
}

export interface GetTrademarkResponse {
    message: string,
    data: {
        records: Trademark[],
        total: number,
    }
}

export interface AddTrademarkResponse {
    message: string,
}

export interface UpdateTrademarkResponse {
    message: string,
}

export interface DeleteTrademarkResponse {
    message: string
}