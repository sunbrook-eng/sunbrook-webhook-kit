// Partner-facing shape of a webhook delivery record. The gateway and partner tooling both use this
// so a delivery looks the same in the API and in the partner's own logs.

export interface PartnerDelivery {
  delivery_id: string;
  subscription_id: string;
  event_type: string;
  status: "delivered" | "failed" | "pending";
  attempt_count: number;
  last_response_code: number | null;
  delivered_at: string | null;
  created_at: string;
}

const STATUSES = new Set(["delivered", "failed", "pending"]);

export function toPartnerDelivery(row: Record<string, unknown>): PartnerDelivery {
  const status = String(row.status);
  return {
    delivery_id: String(row.delivery_id),
    subscription_id: String(row.subscription_id),
    event_type: String(row.event_type),
    status: (STATUSES.has(status) ? status : "pending") as PartnerDelivery["status"],
    attempt_count: Number(row.attempt_count ?? 0),
    last_response_code: row.last_response_code == null ? null : Number(row.last_response_code),
    delivered_at: row.delivered_at == null ? null : String(row.delivered_at),
    created_at: String(row.created_at),
  };
}
