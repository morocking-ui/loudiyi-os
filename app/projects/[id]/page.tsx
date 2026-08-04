"use client";

import { useParams, useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { usePageViewAudit } from "@/lib/hooks/useAudit";
import { useAudit } from "@/lib/hooks/useAudit";
import { useEffect } from "react";
import { getCurrentUser } from "@/lib/user-context";
import { ArrowLeft } from "lucide-react";
import { DownloadInvoiceButton } from "@/components/pdf/DownloadInvoiceButton";
import { invoiceItems } from "@/data/invoiceData";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const { logAction } = useAudit();
  const user = getCurrentUser();
  const now = new Date();

  // Track page view
  usePageViewAudit();

  // Find the project
  const project = projects.find((p) => p.id === params.id);

  // Log project view
  useEffect(() => {
    if (project) {
      logAction('view_project_detail', {
        projectId: project.id,
        projectName: project.name,
      });
    }
  }, [project]);

  // If project not found
  if (!project) {
    return (
      <main className="min-h-screen bg-background p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold">Projet non trouvé</h1>
          <button 
            onClick={() => router.back()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Retour
          </button>
        </div>
      </main>
    );
  }

  // Status badge color
  const statusColors = {
    active: "bg-green-100 text-green-800",
    attention: "bg-red-100 text-red-800",
    completed: "bg-blue-100 text-blue-800",
    delayed: "bg-yellow-100 text-yellow-800",
  };

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Top Bar with Back Button and PDF Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>
          
          <DownloadInvoiceButton
            project={project}
            items={invoiceItems}
            invoiceNumber="001-2020"
            date={project.startDate}
          />
        </div>

        {/* Project Header */}
        <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {project.name}
              </h1>
              {project.nameAr && (
                <h2 
                  className="text-2xl md:text-3xl font-bold text-muted-foreground mt-1"
                  dir="rtl"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                >
                  {project.nameAr}
                </h2>
              )}
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[project.status]}`}>
              {project.status === "active" && "Actif"}
              {project.status === "attention" && "⚠️ Attention"}
              {project.status === "completed" && "✓ Terminé"}
              {project.status === "delayed" && "⏰ Retardé"}
            </span>
          </div>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-sm font-medium text-slate-500 mb-1">Client</h3>
            <p className="text-lg font-semibold">{project.clientName}</p>
          </div>

          {/* Location */}
          {project.location && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-sm font-medium text-slate-500 mb-1">📍 Emplacement</h3>
              <p className="text-lg font-semibold">{project.location}</p>
            </div>
          )}

          {/* Progress */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-sm font-medium text-slate-500 mb-1">Progression</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
              <span className="text-lg font-bold">{project.progress}%</span>
            </div>
          </div>

          {/* Dates */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-sm font-medium text-slate-500 mb-1">Dates</h3>
            <div className="space-y-1">
              <p className="text-sm">
                <span className="text-slate-500">Début:</span>{" "}
                <span className="font-medium">{project.startDate}</span>
              </p>
              {project.deliveryDate && (
                <p className="text-sm">
                  <span className="text-slate-500">Livraison:</span>{" "}
                  <span className="font-medium">{project.deliveryDate}</span>
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          {project.description && (
            <div className="bg-white rounded-xl shadow-sm border p-6 md:col-span-2">
              <h3 className="text-sm font-medium text-slate-500 mb-1">Description</h3>
              <p className="text-base">{project.description}</p>
            </div>
          )}
        </div>

        {/* User info - bottom right */}
        <div className="fixed bottom-3 right-24 text-sm text-slate-600 select-none">
          {user.name} • {now.toLocaleDateString('fr-MA')} {now.toLocaleTimeString('fr-MA', {hour: '2-digit', minute: '2-digit'})}
        </div>
      </div>
    </main>
  );
}