import { Situation } from "@/types/situation";
import { Relance } from "@/types/relance";

export function getRemainingAmount(situation: Situation): number {
  return situation.amount - situation.amountPaid;
}

export function getDaysLate(situation: Situation): number {
  const due = new Date(situation.dueDate);
  const today = new Date();
  const diffMs = today.getTime() - due.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
}

export type UrgencyLevel = "critical" | "urgent" | "warning" | "normal" | "paid";

export function getUrgencyLevel(situation: Situation): UrgencyLevel {
  if (situation.status === "payee") return "paid";
  if (situation.status === "contentieux" || situation.status === "mise-en-demeure") return "critical";

  const daysLate = getDaysLate(situation);
  if (daysLate > 60) return "critical";
  if (daysLate >= 45) return "urgent";
  if (daysLate >= 30) return "warning";
  return "normal";
}

export function getSituationRelances(situationId: string, allRelances: Relance[]): Relance[] {
  return allRelances
    .filter((r) => r.situationId === situationId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getLastRelance(situationId: string, allRelances: Relance[]): Relance | null {
  const sorted = getSituationRelances(situationId, allRelances);
  return sorted.length > 0 ? sorted[0] : null;
}