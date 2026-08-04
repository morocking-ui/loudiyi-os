export type SituationStatus =
  | "en-verification"      // En attente de vérification qualité
  | "validee"               // Validée — envoyée au client
  | "en-attente-paiement"   // En attente de paiement
  | "relance-en-cours"      // Relance en cours
  | "mise-en-demeure"       // Mise en demeure
  | "contentieux"           // Contentieux / Action judiciaire
  | "payee"                 // Payée intégralement
  | "litige";                // Litige — bloquée

export interface Situation {
  id: string;
  projectId: string;
  situationNumber: string;       // e.g. "Situation 3"
  amount: number;                 // Montant de la situation (MAD)
  amountPaid: number;             // Montant payé à ce jour
  issueDate: string;              // Date d'émission
  dueDate: string;                // Date d'échéance
  status: SituationStatus;
  validatedBy?: string;           // Chef de projet name
  notes?: string;
}