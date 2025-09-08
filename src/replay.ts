export class ReplayWindow {
  private readonly seen = new Map<string, number>();
  constructor(private readonly ttlSec = 600) {}

  record(deliveryId: string, nowSec: number): boolean {
    for (const [k, exp] of this.seen.entries()) {
      if (exp <= nowSec) this.seen.delete(k);
    }
    if (this.seen.has(deliveryId)) return false;
    this.seen.set(deliveryId, nowSec + this.ttlSec);
    return true;
  }
}
