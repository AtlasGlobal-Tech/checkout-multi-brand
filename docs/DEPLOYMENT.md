# Static deployment

Build npm run build; output dist. No dependencies, build secrets or server runtime. Vercel-compatible config supplied without deploying.

Before external sandbox: review HTTPS API origin in src/config.js, matching engine CHECKOUT_ORIGIN and CSP connect-src; TLS, token-redacted logs, cache/referrer headers and all session states. Never put merchant/provider/HMAC keys in the site.

Local server is loopback development-only and serves working tree. No hosting project/domain/deploy hook created. Static deployment cannot activate payments. Real QR/payer/expiry/provider flows require separate implementation.
