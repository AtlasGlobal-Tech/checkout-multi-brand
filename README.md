# AtlasCore — Multi-brand Checkout

**Product target:** first-party hosted checkout for PagarPix and other authorized applications/merchants integrating AtlasCore APIs. Maintain one brandable presentation layer; the AtlasCore Engine owns payment authorization, routing and authoritative state. XPAY Checkout remains independent. See [product direction and integration stages](docs/PRODUCT.md).

**Current implementation:** responsive static sandbox session viewer for Atlas brands. It displays engine amount/state with an opaque token and no merchant credential.

```powershell
npm test
npm run build
npm run dev
```

Open http://localhost:5173/#token=chk_<64 lowercase hex> with the token from sandbox engine. No dependencies required. Configure public API origin in src/config.js and matching CHECKOUT_ORIGIN in engine.

Explicit sandbox banner; no payable PIX/QR, public creation, payer form or live adapter. Production responses are refused. See [docs](docs/README.md) and [STATUS.md](STATUS.md).

## Canonical AtlasCore documentation
[AtlasCore Architecture Bible](https://github.com/AtlasGlobal-Tech/atlascore-docs) is the official cross-project source of truth. Read [Phase II](https://github.com/AtlasGlobal-Tech/atlascore-docs/blob/main/PHASE-II.md) and its roadmap before changes. Local executable contracts, tests and release evidence remain authoritative for the actual deployed revision; report discrepancies rather than assuming planned capabilities are live. Keep sensitive implementation details private.
