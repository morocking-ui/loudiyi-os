"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function RelanceForm({
  open,
  onOpenChange,
  situationId,
  projectName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  situationId: string;
  projectName: string;
}) {
  const [level, setLevel] = useState("");
  const [actionType, setActionType] = useState("");
  const [notes, setNotes] = useState("");
  const [nextActionDate, setNextActionDate] = useState("");

  function handleSubmit() {
    console.log({
      situationId,
      level,
      actionType,
      notes,
      nextActionDate,
      date: new Date().toISOString(),
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nouvelle Relance — {projectName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Niveau de relance</Label>
            <Select value={level} onValueChange={(value) => setLevel(value ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir un niveau" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rappel-amical">Rappel amical</SelectItem>
                <SelectItem value="1ere-relance">1ère relance</SelectItem>
                <SelectItem value="2eme-relance">2ème relance</SelectItem>
                <SelectItem value="mise-en-demeure">Mise en demeure</SelectItem>
                <SelectItem value="mise-en-demeure-avocat">Mise en demeure (avocat)</SelectItem>
                <SelectItem value="action-judiciaire">Action judiciaire</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Méthode</Label>
            <Select value={actionType} onValueChange={(value) => setActionType(value ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir une méthode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="appel">Appel téléphonique</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="courrier-recommande">Courrier recommandé</SelectItem>
                <SelectItem value="visite-site">Visite sur site</SelectItem>
                <SelectItem value="whatsapp">WhatsApp</SelectItem>
                <SelectItem value="reunion">Réunion client</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Notes</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Détails de l'échange avec le client..."
            />
          </div>

          <div>
            <Label>Prochaine action prévue</Label>
            <Input
              type="date"
              value={nextActionDate}
              onChange={(e) => setNextActionDate(e.target.value)}
            />
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button onClick={handleSubmit}>Enregistrer</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
