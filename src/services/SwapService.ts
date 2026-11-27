import { VanryxClient } from '../VanryxClient';

export class SwapService {
    constructor(private client: VanryxClient) {}

    async getRate(fromCurrency: string, toCurrency: string): Promise<any> {
        return this.client.request('post', '/swap/rate', {
            from_currency: fromCurrency,
            to_currency: toCurrency
        });
    }
}
