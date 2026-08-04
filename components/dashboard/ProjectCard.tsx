"use client";

import { Project } from "@/types/project";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAudit } from "@/lib/hooks/useAudit";
import { useRouter } from "next/navigation";

const statusConfig: Record<Project["status"], { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  active: { label: "Actif", variant: "default" },
  attention: { label: "⚠️", variant: "destructive" },
  completed: { label: "✓", variant: "secondary" },
  delayed: { label: "⏰", variant: "destructive" },
};

interface ProjectCardProps {
  project: Project;
  onView?: () => void;
}

export function ProjectCard({ project, onView }: ProjectCardProps) {
  const status = statusConfig[project.status];
  const { logAction } = useAudit();
  const router = useRouter();

  const handleCardClick = () => {
    console.log("Project clicked:", project.id); // Debug log
    
    // Log the action
    logAction('view_project_detail', {
      projectId: project.id,
      projectName: project.name,
    });
    
    if (onView) onView();
    
    // Navigate to project detail page
    router.push(`/projects/${project.id}`);
  };

  return (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-medium truncate">
              {project.name}
            </CardTitle>
            {project.nameAr && (
              <p 
                className="text-base text-muted-foreground mt-0.5 truncate font-bold"
                dir="rtl"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
              >
                {project.nameAr}
              </p>
            )}
          </div>
          <Badge variant={status.variant} className="ml-2 flex-shrink-0">
            {status.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground mb-1 truncate">
          {project.clientName}
        </p>
        {project.location && (
          <p className="text-xs text-muted-foreground/70 mb-2 truncate">
            📍 {project.location}
          </p>
        )}
        <div className="w-full bg-secondary rounded-full h-1.5 mb-1">
          <div
            className="bg-primary h-1.5 rounded-full transition-all"
            style={{ width: `${project.progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>{project.progress}%</span>
          {project.deliveryDate && (
            <span>📅 {project.deliveryDate}</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}