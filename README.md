# @flomisma/escrow-state-machine

Condition evaluation, release trigger logic, and dispute routing for the
Flomisma infrastructure stack.

> **Note:** This package extends [@flomisma/escrow-fsm](https://github.com/flomisma/escrow-state-machine)
> with dispute routing logic. Both are BSL 1.1 licensed.

[![License: BSL 1.1](https://img.shields.io/badge/License-BSL%201.1-amber.svg)](LICENSE)

## What this is

A state machine layer for escrow lifecycle management. Re-exports all of
`@flomisma/escrow-fsm` (funded → releasing → closed → disputed → resolved)
and adds the `routeDispute()` primitive for routing dispute records to the
appropriate resolution path.

## Install

```bash
npm install @flomisma/escrow-state-machine
```

## Usage

```typescript
import {
  createEscrow,
  fundEscrow,
  raiseDispute,
  routeDispute,
} from '@flomisma/escrow-state-machine'

const escrow = await createEscrow({ orderId, buyerId, sellerId, amount })
await fundEscrow(escrow.id, depositTxId, buyerId)

const dispute = { id: 'dsp-1', escrowId: escrow.id, reason: 'non-delivery', ... }
const routing = routeDispute(dispute, { escrowId: escrow.id, amountUsd: 500, ... })
console.log(routing.nextStatus)            // 'under-review'
console.log(routing.recommendedResolution) // 'Review evidence before resolution'
```

## Part of Flomisma

This package is part of the [Flomisma](https://github.com/flomisma)
open infrastructure stack.

## License

This module is source-available under the Business Source License 1.1.
Free for non-commercial use and internal evaluation. Production deployment
in a competing financial infrastructure product requires a commercial license.
Converts to Apache 2.0 on 2030-06-29. See [LICENSE](LICENSE) for full terms.
