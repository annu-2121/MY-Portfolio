import { useListFeaturedProjects, getListFeaturedProjectsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code2, Terminal, Cpu } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredProjects, isLoading } = useListFeaturedProjects({
    query: {
      queryKey: getListFeaturedProjectsQueryKey()
    }
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Annu Rajawat</span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6">
              I build <span className="text-foreground">digital products</span> that matter.
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              A passionate full-stack developer who loves crafting clean, purposeful software — from robust backends to interfaces that feel alive. I speak Hindi and English, and I build things that work.
            </p>

            {/* Skills / Interests quick-view */}
            <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-2xl mx-auto">
              {["React", "TypeScript", "Node.js", "PostgreSQL", "UI/UX Design", "Open Source"].map((tag) => (
                <span key={tag} className="px-3 py-1 text-sm font-mono rounded-md bg-primary/10 border border-primary/20 text-primary">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/projects">
                <span className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-12 px-8 rounded-md w-full sm:w-auto cursor-pointer group">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Work</h2>
              <p className="text-muted-foreground">Selected projects that showcase my expertise.</p>
            </div>
            <Link href="/projects">
              <span className="hidden md:inline-flex items-center text-primary hover:text-primary/80 font-mono text-sm cursor-pointer group">
                View all projects
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {isLoading ? (
              Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="h-[300px] w-full rounded-xl bg-muted/50" />
                  <Skeleton className="h-6 w-3/4 bg-muted/50" />
                  <Skeleton className="h-4 w-full bg-muted/50" />
                </div>
              ))
            ) : featuredProjects?.length ? (
              featuredProjects.map((project, index) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/projects/${project.id}`}>
                    <span className="group relative flex flex-col rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-colors cursor-pointer">
                      <div className="aspect-video w-full overflow-hidden bg-muted relative">
                        {project.imageUrl ? (
                          <img 
                            src={project.imageUrl} 
                            alt={project.title}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-secondary">
                            <Code2 className="h-12 w-12 text-muted-foreground/50" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                          <div className="flex gap-3" onClick={e => e.stopPropagation()}>
                            {project.demoUrl && (
                              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
                                Live Demo
                              </a>
                            )}
                            {project.githubUrl && (
                              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-background text-foreground border border-border text-sm font-medium rounded hover:bg-accent transition-colors">
                                Source
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map(tech => (
                            <span key={tech} className="px-2 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground">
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
              <div className="col-span-full py-12 text-center text-muted-foreground">
                <Terminal className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No featured projects found.</p>
              </div>
            )}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/projects">
              <span className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full rounded-md cursor-pointer">
                View all projects
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">Design Engineering Philosophy</h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg">
                  I believe the best products live at the intersection of rigorous engineering and thoughtful design.
                </p>
                <p>
                  A great interface is not just about looking good—it's about feeling right. It's the subtle animations, the sensible empty states, the crisp typography, and the confidence that every interaction will respond exactly as expected.
                </p>
                <ul className="space-y-4 mt-8">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Terminal className="h-3 w-3" />
                    </div>
                    <span><strong>Performance as a feature:</strong> Fast load times and 60fps animations are non-negotiable.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Cpu className="h-3 w-3" />
                    </div>
                    <span><strong>Robust architecture:</strong> Clean code that scales with the product and team.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Code2 className="h-3 w-3" />
                    </div>
                    <span><strong>Obsessive detail:</strong> Sweating the small stuff because the details are the design.</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl border border-border bg-card/50 overflow-hidden relative p-8">
                {/* Decorative code block */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="mt-8 font-mono text-sm sm:text-base text-muted-foreground leading-loose">
                  <p><span className="text-primary">const</span> <span className="text-blue-400">developer</span> = {'{'}</p>
                  <p className="pl-4">name: <span className="text-amber-300">'Anonymous'</span>,</p>
                  <p className="pl-4">role: <span className="text-amber-300">'Design Engineer'</span>,</p>
                  <p className="pl-4">skills: [<span className="text-amber-300">'React'</span>, <span className="text-amber-300">'TypeScript'</span>],</p>
                  <p className="pl-4">passion: <span className="text-primary">true</span>,</p>
                  <p className="pl-4">build: <span className="text-primary">async</span> () {`=>`} {'{'}</p>
                  <p className="pl-8">await <span className="text-blue-400">craft</span>(<span className="text-amber-300">'great_products'</span>);</p>
                  <p className="pl-4">{'}'}</p>
                  <p>{'};'}</p>
                </div>
              </div>
              <div className="absolute -inset-4 bg-primary/10 blur-3xl z-[-1] rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}