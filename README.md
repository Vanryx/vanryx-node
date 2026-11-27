# Vanryx Node.js SDK

Official Node.js SDK for Vanryx payment services.

## Installation

```bash
npm install @vanryx/sdk
```

## Usage

```typescript
import { VanryxClient, PaymentService, SwapService, WebhookHandler } from '@vanryx/sdk';

const apiKey = process.env.VANRYX_API_KEY || '';
const client = new VanryxClient(apiKey);

const paymentService = new PaymentService(client);
const swapService = new SwapService(client);
const webhookHandler = new WebhookHandler();

// Create Invoice
const invoice = await paymentService.createInvoice({
    amount: '49.95',
    currency: 'USD',
    order_id: 'order_123'
});

// Create Static Address
const address = await paymentService.createStaticAddress({
    to_currency: 'BTC',
    network: 'BTC'
});

// Swap Rate
const rate = await swapService.getRate('XRP', 'USD');

// Webhook Handling
const payload = webhookHandler.parsePayload(req.body);
if (webhookHandler.isInvoiceFulfilled(payload)) {
    const dedupeKey = webhookHandler.getDedupeKey(payload);
    // process payment
}
```

## Webhook Notes
- Signature verification is NOT yet active or enforced by the API.
- Use a secret token in `callback_url` (e.g., `callback_url?secret=MY_SECRET`) for verification.
- Deduplicate webhooks using `${event}:${transaction.tx_id}`.
- Fulfill orders only when `type === 'Invoice'` and top-level `fulfilled === true`.
- Extension point for HMAC signature verification is included in `WebhookHandler`.
