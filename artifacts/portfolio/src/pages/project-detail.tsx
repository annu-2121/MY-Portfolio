import { useGetProject, getGetProjectQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowLeft, Github, ExternalLink, Code2, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetail() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const { data: project, isLoading, isError } = useGetProject(id, {
    query: {
      enabled: !!id,
      queryKey: getGetProjectQueryKey(id),
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-4xl">
        <Skeleton className="h-5 w-28 mb-10 bg-muted/50" />
        <Skeleton className="h-10 w-2/3 mb-4 bg-muted/50" />
        <Skeleton className="h-5 w-1/3 mb-10 bg-muted/50" />
        <Skeleton className="aspect-video w-full rounded-xl mb-10 bg-muted/50" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full bg-muted/50" />
          <Skeleton className="h-4 w-full bg-muted/50" />
          <Skeleton className="h-4 w-3/4 bg-muted/50" />
        </div>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="container mx-auto px-4 py-32 sm:px-6 lg:px-8 max-w-4xl text-center">
        <Code2 className="h-14 w-14 mx-auto mb-6 text-muted-foreground/40" />
        <h2 className="text-2xl font-bold mb-2">Project not found</h2>
        <p className="text-muted-foreground mb-8">This project doesn't exist or may have been removed.</p>
        <Link href="/projects">
          <span className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium cursor-pointer">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-4xl">
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Link href="/projects">
          <span className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-mono text-sm transition-colors cursor-pointer mb-10 group">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            All Projects
          </span>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="flex flex-wrap items-center gap-3 mb-3">
          {project.featured && (
            <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-sm bg-primary/20 text-primary border border-primary/30">
              Featured
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(project.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">{project.title}</h1>

        {/* Action links */}
        <div className="flex flex-wrap gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:border-primary/40 hover:bg-accent transition-colors"
            >
              <Github className="h-4 w-4" />
              View Source
            </a>
          )}
        </div>
      </motion.div>

      {/* Cover image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="aspect-video w-full rounded-xl overflow-hidden border border-border bg-secondary mb-12"
      >
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Code2 className="h-16 w-16 text-muted-foreground/20" />
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="lg:col-span-2"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-primary rounded-full"></span>
            About this project
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">{project.description}</p>
        </motion.div>

        {/* Tech stack sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="p-5 rounded-xl border border-border bg-card/50 sticky top-24">
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="px-3 py-1.5 text-sm font-mono rounded-md bg-secondary text-secondary-foreground border border-border/60"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
