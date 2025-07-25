export interface Category {
    id: number,
    name: string,
    parent_id: number | null,
    level: number,
    created_at: Date,
    updated_at: Date,
}

export interface GetCategoryResponse {
    message: string,
    data: {
        category: Category[],
        level: number,
    }
}

export interface Attribute {
    id?: number,
    name: string,
    value: string[],
    parent_id: number | null,
    created_at?: Date,
    updated_at?: Date,
}

export interface GetAttributeResponse {
    message: string,
    data: {
        attribute: Attribute[],
    }
}

export interface AddAttributeResponse {
    message: string,
}

export interface UpdateAttributeResponse {
    message: string,
}

export interface DeleteAttributeResponse {
    message: string,
}