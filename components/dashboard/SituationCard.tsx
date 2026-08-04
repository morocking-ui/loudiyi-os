"use client";

import { useState } from "react";
import { Situation } from "@/types/situation";
import { Relance } from "@/types/relance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getRemainingAmount,
  getDaysLate,
  getUrgencyLevel,
  getLastRelance,
} from "@/lib/situations";
import { RelanceForm } from "./RelanceForm";

const urgencyConfig = {
  critical: { label: "Critique", className: "bg-red-100 text-red-700 border-red-200" },
  urgent: { label: "Urgent", className: "bg-orange-100 text-orange-700 border-orange-200" },
  warning: { label: "Attention", className: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  normal: { label: "Normal", className: "bg-blue-100 text-blue-700 border-blue-200" },
  paid: { label: "Payée", className: "bg-green-100 text-green-700 border-green-200" },
};

const levelLabels: Record<string, string> = {
  "rappel-amical": "Rappel amical",
  "1ere-relance": "1ère relance",
  "2eme-relance": "2ème relance",
  "mise-en-demeure": "Mise en demeure",
  "mise-en-demeure-avocat": "Mise en demeure (avocat)",
  "action-judiciaire": "Action judiciaire",
};

export function SituationCard({
  situation,
  projectName,
  clientName,
  relances,
}: {
  situation: Situation;
  projectName: string;
  clientName: string;
  relances: Relance[];
}) {
  const [formOpen, setFormOpen] = useState(false);

  const remaining = getRemainingAmount(situation);
  const daysLate = getDaysLate(situation);
  const urgency = urgencyConfig[getUrgencyLevel(situation)];
  const lastRelance = getLastRelance(situation.id, relances);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base font-medium">{projectName}</CardTitle>
            <p className="text-sm text-muted-foreground">{clientName} — {situation.situationNumber}</p>
          </div>
          <Badge className={urgency.className}>{urgency.label}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-muted-foreground">Reste à payer</p>
            <p className="text-lg font-semibold">{remaining.toLocaleString("fr-FR")} MAD</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Jours de retard</p>
            <p className="text-lg font-semibold">{daysLate} jours</p>
          </div>
        </div>

        <div className="text-sm text-muted-foreground mb-4">
          {lastRelance ? (
            <>
              <p>Dernier suivi: {levelLabels[lastRelance.level]} — {new Date(lastRelance.date).toLocaleDateString("fr-FR")}</p>
              {lastRelance.nextActionDate && (
                <p>Prochaine action prévue: {new Date(lastRelance.nextActionDate).toLocaleDateString("fr-FR")}</p>
              )}
            </>
          ) : (
            <p>Aucun suivi enregistré</p>
          )}
        </div>

        <Button size="sm" onClick={() => setFormOpen(true)}>
          + Nouvelle Relance
        </Button>

        <RelanceForm
          open={formOpen}
          onOpenChange={setFormOpen}
          situationId={situation.id}
          projectName={projectName}
        />
      </CardContent>
    </Card>
  );
}