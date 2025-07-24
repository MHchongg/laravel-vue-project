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