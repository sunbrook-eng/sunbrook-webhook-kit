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
