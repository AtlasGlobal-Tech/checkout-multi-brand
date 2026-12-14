# Session contract · v0.1

Merchant backend creates charge with private credential; buyer receives only checkout capability. Browser GET {apiOrigin}/api/checkouts/{token} uses no cookies or merchant keys.

```json
{"brandSlug":"pixbrasil","amountMinor":1234,"currency":"BRL","status":"pending","mode":"sandbox","paymentCode":null,"expiresAt":null}
```

Poll every five seconds while pending/visible; stop at terminal result/page exit. Errors show retry, never success. Server authoritative. States pending/paid/expired/cancelled/failed/refunded.

Use fragment tokens. Legacy query link is immediately replaced but may already reach logs. Suppress capabilities in page/API logs; use no-store/no-referrer.

DOM uses textContent, no untrusted HTML/redirect. Brand from API, not hostname/query. Client rejects production and non-null paymentCode. Real payer/QR flows need their own lifecycle contract.

No name/CPF form yet: no real provider or payer-update capability selected. Backend can validate merchant-supplied numeric document; never exposes payer data here.
