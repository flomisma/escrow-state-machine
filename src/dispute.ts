import type { EscrowStatus } from '../../escrow-fsm/src/escrow-service.js';

export type DisputeReason = 'non-delivery' | 'quality' | 'fraud' | 'timeout';

export interface DisputeRecord {
  id: string;
  escrowId: string;
  reason: DisputeReason;
  raisedAt: Date;
  raisedBy: 'buyer' | 'seller' | 'system';
  status: 'open' | 'under-review' | 'resolved';
  resolution?: 'buyer-refund' | 'seller-release' | 'split';
}

export interface EscrowContext {
  escrowId: string;
  currentStatus: EscrowStatus;
  buyerId: string;
  sellerId: string;
  amountUsd: number;
  createdAt: Date;
}

export function routeDispute(
  dispute: DisputeRecord,
  context: EscrowContext,
): { nextStatus: DisputeRecord['status']; recommendedResolution?: string } {
  if (dispute.reason === 'fraud') {
    return { nextStatus: 'under-review', recommendedResolution: 'Escalate to manual arbitration' };
  }

  if (dispute.reason === 'timeout') {
    return { nextStatus: 'resolved', recommendedResolution: 'buyer-refund' };
  }

  if (context.amountUsd > 10_000) {
    return { nextStatus: 'under-review', recommendedResolution: 'High-value: manual review required' };
  }

  return { nextStatus: 'under-review', recommendedResolution: 'Review evidence before resolution' };
}
