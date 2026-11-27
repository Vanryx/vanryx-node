import { VanryxClient } from '../VanryxClient';
import { ValidationError } from '../exceptions/VanryxException';

interface InvoiceRequest {
    amount: string;
    currency?: string;
    lifetime?: number;
    fee_paid_by_payer?: boolean;
    under_paid_coverage?: number;
    callback_url?: string;
    return_url?: string;
    email?: string;
    order_id?: string;
    thanks_message?: string;
    description?: string;
    // Explicitly prohibited fields
    allowed_assets?: any;
    to_currency?: any;
    network?: any;
}

interface StaticAddressRequest {
    to_currency: string;
    network: string;
    callback_url?: string;
    email?: string;
    order_id?: string;
    label?: string;
    description?: string;
}

export class PaymentService {
    constructor(private client: VanryxClient) {}

    async createInvoice(data: InvoiceRequest): Promise<any> {
        // Reject prohibited fields
        if ('allowed_assets' in data || 'to_currency' in data || 'network' in data) {
            throw new ValidationError('Fields allowed_assets, to_currency, and network are not allowed in createInvoice.');
        }

        return this.client.request('post', '/payment/invoice', data);
    }

    async createStaticAddress(data: StaticAddressRequest): Promise<any> {
        return this.client.request('post', '/payment/static-address', data);
    }
}
