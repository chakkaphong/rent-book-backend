export interface ICustomerResponse {
    id?: string
    username?: string

    success?: boolean;
    message?: string;
}


export interface ICustomerService {
    findUsers(): Promise<ICustomerResponse[]>
}