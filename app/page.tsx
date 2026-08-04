import { projects } from "@/data/projects";
import { clients } from "@/data/clients";
import { situations } from "@/data/situations";
import { relances } from "@/data/relances";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { SituationCard } from "@/components/dashboard/SituationCard";
import { getRemainingAmount, getUrgencyLevel } from "@/lib/situations";

export default function Home() {
  const activeProjects = projects.filter((p) => p.status === "active");

  const totalUnpaid = situations.reduce(
    (sum, s) => sum + getRemainingAmount(s),
    0
  );
  const criticalCount = situations.filter(
    (s) => getUrgencyLevel(s) === "critical"
  ).length;

  function getProjectName(projectId: string) {
    return projects.find((p) => p.id === projectId)?.name ?? "Projet inconnu";
  }

  function getClientNameForProject(projectId: string) {
    const project = projects.find((p) => p.id === projectId);
    return project?.clientName ?? "Client inconnu";
  }

  return (
    <main className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Centre de Commande</h1>
          <p className="text-3xl font-black mt-2" dir="rtl">مركز القيادة</p>
        </div>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">
              Situation des Impayés
            </h2>
            <p className="text-sm text-muted-foreground">
              Total: <span className="font-semibold text-foreground">{totalUnpaid.toLocaleString("fr-FR")} MAD</span>
              {" · "}
              Situations: {situations.length}
              {" · "}
              Critiques: <span className="font-semibold text-red-600">{criticalCount}</span>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {situations.map((situation) => (
              <SituationCard
                key={situation.id}
                situation={situation}
                projectName={getProjectName(situation.projectId)}
                clientName={getClientNameForProject(situation.projectId)}
                relances={relances}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-medium mb-4">
            Projets actifs ({activeProjects.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
