// Re-export everything from @flomisma/escrow-fsm
export * from '../../escrow-fsm/src/index.js';

// Dispute routing layer (escrow-state-machine extension)
export type { DisputeReason, DisputeRecord, EscrowContext } from './dispute.js';
export { routeDispute } from './dispute.js';
