interface WebhookPayload {
    event: string;
    type: 'Static' | 'Invoice';
    transaction: {
        tx_id: string;
        amount: string;
        currency: string;
        fulfilled: boolean;
    };
}

export class WebhookHandler {
    // NOTE: Extension point for HMAC signature verification.
    // Merchants should verify signatures here to ensure request authenticity.
    // verifySignature(payload: string, signature: string, secret: string): boolean { ... }

    parsePayload(payload: any): WebhookPayload {
        // Simple validation or type casting
        return payload as WebhookPayload;
    }

    getDedupeKey(payload: WebhookPayload): string {
        return `${payload.event}:${payload.transaction.tx_id}`;
    }

    isInvoiceFulfilled(payload: WebhookPayload): boolean {
        return payload.type === 'Invoice' && payload.transaction.fulfilled === true;
    }
}
