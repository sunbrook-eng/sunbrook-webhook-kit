# @sunbrook/webhook-kit

Signature verification and replay-window guards for Sunbrook partner event webhooks.

## Usage

```ts
import { verifySignature } from "@sunbrook/webhook-kit";
const ok = verifySignature(rawBody, headerSig, signingKey, timestampSec);
```

<!-- community docs note by tomas-zielinski: clarified quickstart setup -->

## Community Notes

See `CONTRIBUTING` guidelines in issues before opening large changes.

### Operational Note #8
- Verified request retry and timeout bounds in SDK build #8.

### Operational Note #10
- Verified request retry and timeout bounds in SDK build #10.
