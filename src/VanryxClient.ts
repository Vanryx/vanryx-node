import axios, { AxiosInstance, AxiosError } from 'axios';
import {
    AuthenticationException,
    ForbiddenException,
    ValidationError,
    RateLimitException,
    ServiceUnavailableException,
    VanryxException
} from './exceptions/VanryxException';

export class VanryxClient {
    private client: AxiosInstance;

    constructor(
        private apiKey: string,
        private baseUrl: string = 'https://api.vanryx.com/api/v1'
    ) {
        this.client = axios.create({
            baseURL: this.baseUrl,
            headers: {
                'Merchant-API-Key': this.apiKey,
                'Content-Type': 'application/json'
            }
        });
    }

    protected async request<T>(method: 'get' | 'post', path: string, data?: any, headers?: Record<string, string>): Promise<T> {
        try {
            const response = await this.client.request<T>({
                method,
                url: path,
                data,
                headers
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const axiosError = error as AxiosError<{ message?: string; errors?: any }>;
                const status = axiosError.response?.status;
                const data = axiosError.response?.data;
                const message = data?.message || axiosError.message;

                if (status === 422 && data?.errors) {
                    throw new ValidationError(JSON.stringify(data.errors));
                }

                switch (status) {
                    case 401: throw new AuthenticationException(message);
                    case 403: throw new ForbiddenException(message);
                    case 422: throw new ValidationError(message);
                    case 429: throw new RateLimitException(message);
                    case 503: throw new ServiceUnavailableException(message);
                    default: throw new VanryxException(message, status);
                }
            }
            throw new VanryxException(error instanceof Error ? error.message : 'Unknown error');
        }
    }
}
