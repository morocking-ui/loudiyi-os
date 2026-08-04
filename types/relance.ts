export type RelanceActionType =
  | "appel"
  | "email"
  | "courrier-recommande"
  | "visite-site"
  | "whatsapp"
  | "reunion";

export type RelanceLevel =
  | "rappel-amical"
  | "1ere-relance"
  | "2eme-relance"
  | "mise-en-demeure"
  | "mise-en-demeure-avocat"
  | "action-judiciaire";

export type RelanceResult =
  | "promesse-paiement"
  | "paiement-partiel"
  | "pas-de-reponse"
  | "refus-payer"
  | "litige-qualite"
  | "paiement-integral";

export interface Relance {
  id: string;
  situationId: string;
  date: string;
  author: string;
  actionType: RelanceActionType;
  level: RelanceLevel;
  result?: RelanceResult;
  nextActionDate?: string;
  notes?: string;
}
