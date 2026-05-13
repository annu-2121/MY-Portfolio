import { useListProjects, getListProjectsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

export default function Projects() {
  const { data: projects, isLoading } = useListProjects({
    query: {
      queryKey: getListProjectsQueryKey()
    }
  });

  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mb-12"
      >
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Projects</h1>
        <p className="text-xl text-muted-foreground">
          A collection of my work spanning web applications, tools, and experiments.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-4 rounded-xl border border-border p-4">
              <Skeleton className="h-[200px] w-full rounded-lg bg-muted/50" />
              <Skeleton className="h-6 w-3/4 bg-muted/50" />
              <Skeleton className="h-16 w-full bg-muted/50" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16 bg-muted/50" />
                <Skeleton className="h-6 w-16 bg-muted/50" />
              </div>
            </div>
          ))
        ) : projects?.length ? (
          projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/projects/${project.id}`}>
                <span className="flex flex-col h-full rounded-xl border border-border bg-card hover:border-primary/50 transition-colors overflow-hidden group cursor-pointer">
                  <div className="aspect-video w-full overflow-hidden bg-muted relative border-b border-border">
                    {project.imageUrl ? (
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-secondary">
                        <Code2 className="h-10 w-10 text-muted-foreground/30" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 flex gap-2" onClick={e => e.stopPropagation()}>
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:text-primary transition-colors hover:bg-background"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a 
                          href={project.demoUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:text-primary transition-colors hover:bg-background"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      {project.featured && (
                        <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-sm bg-primary/20 text-primary border border-primary/30">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.techStack.map(tech => (
                        <span key={tech} className="px-2 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground border border-border/50">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </span>
              </Link>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center border border-dashed border-border rounded-xl">
            <Code2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <h3 className="text-lg font-medium mb-1">No projects found</h3>
            <p className="text-muted-foreground">Check back later for updates.</p>
          </div>
        )}
      </div>
    </div>
  );
}