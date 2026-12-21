# AtlasCore Checkout — product direction

**Direction clarified on 2026-12-21.** Own reusable, brandable checkout experience for applications consuming AtlasCore APIs and authorized merchant integrations. It is a shared presentation product, not an independent payment engine, new financial brand, merchant account, or replacement for the XPAY checkout. This is a product target; current code remains sandbox-only.

## Scope and first use

- PagarPix is the proposed first implementation: a merchant creates a permitted BRL payment through its backend and shares or redirects to the hosted checkout.
- Other AtlasCore-consuming applications and external merchant use cases can adopt the same checkout after onboarding, entitlement and contract validation. Existing brand-map entries are candidate presentation configurations only, not an approved rollout.
- XPAY.Expert retains its own checkout, backend, sessions and releases. No automatic migration, merge or shared credentials.
- DePix/AtlasWallet and other products adopt this component only if their distinct operation and payer journeys are compatible; do not turn wallet creation, signing or asset transfer into a generic checkout.

## Proposed experience

Product direction clarified by the owner: a clean, modern and neutral checkout, displaying only payment methods permitted by the originating authenticated application and session. Merchant logo and authorized identity can personalize the presentation without changing its layout or authorization. For an approved PIX charge, the intended UX presents the actual server-issued QR code and PIX copy-and-paste string, with clear value, status and expiry; current sandbox continues to reject payable instructions. Hosted store checkout and shared payment link use the same component. Detailed visual design and implementation are deferred until the rest of the ecosystem is aligned.

One maintained frontend with per-authorized-brand visual identity, compact responsive layout, amount/currency/reference, allowed methods, clear pending/terminal states, expiry and retry behaviour, accessible copy actions, and localization as required. Display only server-authorized payment instructions. Hosted redirect/payment-link integration first; embedding or SDK later, separately scoped.

## Responsibility boundaries

| Component | Responsibility |
|---|---|
| Merchant application/backend | Customer order, authenticated API request, merchant reference, redirect/link, order reconciliation |
| AtlasCore Engine | Tenant/merchant authorization, allowed brand and rails, idempotent charge, provider routing, checkout capability, authoritative financial state, ledger/reconciliation |
| Checkout frontend | Present the authorized session, brand and selected instructions; read/display status and use only explicitly scoped payer actions |
| Provider adapter | Server-side interaction with the approved rail and validation of provider events |
| Merchant event delivery | Authenticated event/callback contract and retries after implementation and verification; never treat browser redirect as proof of settlement |

```mermaid
flowchart LR
  M[Merchant application / backend] -->|Authenticated API| E[AtlasCore Engine]
  E -->|Opaque checkout capability| M
  M -->|Hosted checkout link| C[AtlasCore Checkout]
  C -->|Scoped session read / approved actions| E
  E -->|Authorized adapter| P[Payment rail]
  P -->|Validated events| E
  E -->|Merchant event / status| M
```

This describes a target, not a live interface protocol. Use the executable Engine contract and fixtures rather than inventing endpoint names or response fields. See [AtlasCore contracts](https://github.com/AtlasGlobal-Tech/atlascore-docs/blob/main/contracts/README.md), [client onboarding](https://github.com/AtlasGlobal-Tech/atlascore-docs/blob/main/delivery/CLIENTS.md), and [current sandbox session contract](INTEGRATION.md).

## Delivery stages

1. Retain and verify the static sandbox viewer; reconcile the actual checkout read contract with Engine main. Use synthetic sessions; test mobile, accessibility, tenant/brand entitlement and terminal/error states.
2. PagarPix sandbox pilot: authenticated merchant creation, hosted brand-specific checkout, deterministic status and reconciliation. Test duplicate requests, invalid/expired capabilities, rejected cross-tenant access and errors.
3. Define and implement a real payer/PIX lifecycle only after the approved API contracts, adapters, validated events, limits, sensitive-data handling and recovery are ready. No fraudulent/false confirmation on client-side events.
4. Publish integration documentation and test examples for merchant apps; add other brands by authorization and demonstrated compatibility. Consider embedding/SDK only after the hosted flow is stable.
5. Production release requires provider authorization, end-to-end evidence and explicit operational approval. Keep secrets, provider accounts, customer data and sensitive implementation private. Reassess repository visibility before introducing any sensitive code.

No public API key, provider secret or wallet private key is sent to the browser. Display branding is not merchant authorization. The server determines permitted session data and state; the checkout never owns the ledger, provider selection, custody or settlement. No live payment, external deployment, domain change or new API contract is authorized by this document.
