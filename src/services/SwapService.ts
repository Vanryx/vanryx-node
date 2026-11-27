import { VanryxClient } from '../VanryxClient';

export class SwapService extends VanryxClient {
    async getRate(fromCurrency: string, toCurrency: string): Promise<any> {
        return this.request('post', '/swap/rate', {
            from_currency: fromCurrency,
            to_currency: toCurrency
        });
    }
}
