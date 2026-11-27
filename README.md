# Vanryx Node.js SDK

Official Node.js SDK for Vanryx payment services.

## Installation

```bash
npm install @vanryx/sdk
```

## Usage

```typescript
import { PaymentService, SwapService, WebhookHandler } from '@vanryx/sdk';

const apiKey = process.env.VANRYX_API_KEY || '';

const paymentService = new PaymentService(apiKey);
const swapService = new SwapService(apiKey);
const webhookHandler = new WebhookHandler();

// Create Invoice
const invoice = await paymentService.createInvoice({
    amount: '49.95',
    currency: 'USD',
    order_id: 'order_123'
});

// Create Static Address
const address = await paymentService.createStaticAddress({
    to_currency: 'XRP',
    network: 'XRPL',
    // destination_tag for XRP is automatically handled in the response
});

// Swap Rate
const rate = await swapService.getRate('USD', 'XRP');

// Webhook Handling
const payload = webhookHandler.parsePayload(req.body);
if (webhookHandler.isInvoiceFulfilled(payload)) {
    const dedupeKey = webhookHandler.getDedupeKey(payload);
    // process payment
}
```

## Webhook Notes
- Currently, there is no signature header.
- Merchants can pass a secret token in `callback_url` (e.g., `callback_url?secret=MY_SECRET`) for verification.
- Deduplicate webhooks using `${event}:${transaction.tx_id}`.
- Fulfill orders only when `type === 'Invoice'` and `fulfilled === true`.
- Extension point for HMAC signature verification is included in `WebhookHandler`.
