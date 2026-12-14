# Multi-brand Checkout

Responsive static sandbox session viewer for Atlas brands. It displays engine amount/state with an opaque token and no merchant credential.

```powershell
npm test
npm run build
npm run dev
```

Open http://localhost:5173/#token=chk_<64 lowercase hex> with the token from sandbox engine. No dependencies required. Configure public API origin in src/config.js and matching CHECKOUT_ORIGIN in engine.

Explicit sandbox banner; no payable PIX/QR, public creation, payer form or live adapter. Production responses are refused. See [docs](docs/README.md) and [STATUS.md](STATUS.md).
