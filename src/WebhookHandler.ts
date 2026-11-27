export interface TransactionPayload {
    sent_amount?: string;
    received_amount?: string;
    service_fee?: string;
    tx_id: string;
    currency: string;
    network: string;
    from_address?: string;
    address: string;
    destination_tag?: number;
    detected_at: string;
    confirmed_at?: string;
}

export interface WebhookPayload {
    event: 'transaction.pending' | 'transaction.confirmed' | 'transaction.failed';
    type: 'Static' | 'Invoice';
    transaction?: TransactionPayload;
    // Top-level invoice fields
    track_id?: string;
    invoice_status?: string;
    fulfilled?: boolean;
    amount?: string;
    currency?: string;
    fee_paid_by_payer?: boolean;
    under_paid_coverage?: number;
    payment_currency?: string;
    payment_network?: string;
    amount_due?: string;
    amount_paid?: string;
    remaining_amount?: string;
    excess_amount?: string;
    fulfilled_at?: string;
}

export class WebhookHandler {
    // NOTE: Extension point for HMAC signature verification.
    // Merchants should verify signatures here to ensure request authenticity.
    // verifySignature(payload: string, signature: string, secret: string): boolean { ... }

    parsePayload(payload: any): WebhookPayload {
        return payload as WebhookPayload;
    }

    getDedupeKey(payload: WebhookPayload): string {
        const txId = payload.transaction?.tx_id || 'unknown';
        return `${payload.event}:${txId}`;
    }

    isInvoiceFulfilled(payload: WebhookPayload): boolean {
        return payload.type === 'Invoice' && payload.fulfilled === true;
    }
}
