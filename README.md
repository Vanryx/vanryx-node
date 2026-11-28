# Vanryx Node.js SDK

Vanryx is a modern **Crypto Payment Gateway & Wallet** designed for high-performance commerce. This official SDK provides a simple, type-safe interface for integrating Vanryx payments, swaps, and webhooks into your Node.js and TypeScript applications.

[Vanryx.com](https://vanryx.com) • [Dashboard](https://app.vanryx.com) • [API Documentation](https://docs.vanryx.com) • [X (Twitter)](https://x.com/vanryxpay) • [YouTube](https://www.youtube.com/@vanryxpay)

## Core Highlights
- **Competitive Fees:** Starting from 0.5% for transactions.
- **Merchant Benefits:** 0% internal merchant-to-merchant transfer fees.
- **Fast Onboarding:** No-KYC onboarding process.
- **Broad Asset Support:**
  - **Native Coins (9):** SOL, ETH, TRON, XRP, BTC, DOGE, BCH, BNB, LTC.
  - **Tokens (2):** USDT (on TRON), USDC (on ETH).

---

## Installation

```bash
npm install @vanryx/sdk
```

---

## Quick Start

### Initialize the Client
```typescript
import { VanryxClient, PaymentService, SwapService } from '@vanryx/sdk';

// Initialize the base client with your Merchant API Key
const client = new VanryxClient('your_api_key_here');

// Initialize services
const payment = new PaymentService(client);
const swap = new SwapService(client);
```

### Create a Payment Invoice
Generate a checkout link for your customers.
```typescript
const invoice = await payment.createInvoice({
    amount: '49.99',
    currency: 'USD',
    order_id: 'ORDER_12345',
    description: 'Payment for Order #12345',
    callback_url: 'https://your-site.com/webhooks/vanryx'
});

console.log('Invoice URL:', invoice.url);
```

### Create a Static Deposit Address
Generate a permanent address for a specific asset and network.
```typescript
const deposit = await payment.createStaticAddress({
    to_currency: 'BTC',
    network: 'BTC',
    label: 'User_Wallet_1'
});

console.log('Deposit Address:', deposit.address);
```

### Lookup Swap Rates
```typescript
const rate = await swap.getRate('ETH', 'USD');
console.log(`Current Rate: 1 ETH = ${rate.price} USD`);
```

---

## Handling Webhooks

Vanryx sends webhooks for transaction events. Use the `WebhookHandler` to process these securely.

```typescript
import { WebhookHandler } from '@vanryx/sdk';

const handler = new WebhookHandler();

// In your Express/Next.js route:
app.post('/webhooks/vanryx', (req, res) => {
    const payload = handler.parsePayload(req.body);

    // 1. Check for fulfillment
    if (handler.isInvoiceFulfilled(payload)) {
        console.log(`Invoice ${payload.track_id} is paid!`);
    }

    // 2. Prevent duplicate processing (Idempotency)
    const dedupeKey = handler.getDedupeKey(payload);
    if (isAlreadyProcessed(dedupeKey)) {
        return res.status(200).send('Already processed');
    }

    // Process event...
    res.status(200).send('OK');
});
```

---

## Available Methods

### `PaymentService`
- `createInvoice(data)`: Creates a new payment invoice.
- `createStaticAddress(data)`: Generates a static deposit address.

### `SwapService`
- `getRate(from, to)`: Retrieves exchange rates between currencies.

### `WebhookHandler`
- `parsePayload(data)`: Casts JSON payload to the `WebhookPayload` interface.
- `getDedupeKey(payload)`: Returns a unique key (`event:tx_id`) for idempotency.
- `isInvoiceFulfilled(payload)`: Checks if an invoice transaction is fulfilled.

---

## Exceptions & Error Handling

The SDK throws specific exceptions based on the API response:

- `AuthenticationException` (401)
- `ForbiddenException` (403)
- `ValidationError` (422)
- `RateLimitException` (429)
- `ServiceUnavailableException` (503)
- `VanryxException` (General error)

---

## Security Notes

1. **API Key Safety:** Store your `Merchant-API-Key` in environment variables (`.env`).
2. **HTTPS Required:** Your webhook `callback_url` must use HTTPS.
3. **Idempotency:** Always use `handler.getDedupeKey()` to prevent duplicate processing.

---

## Official Links
- **Website:** [vanryx.com](https://vanryx.com)
- **Dashboard:** [app.vanryx.com](https://app.vanryx.com)
- **Documentation:** [docs.vanryx.com](https://docs.vanryx.com)
- **GitHub:** [Vanryx](https://github.com/Vanryx)
