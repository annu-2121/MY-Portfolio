import { useGetSkillsSummary, getGetSkillsSummaryQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Terminal } from "lucide-react";

export default function Skills() {
  const { data: categories, isLoading } = useGetSkillsSummary({
    query: {
      queryKey: getGetSkillsSummaryQueryKey()
    }
  });

  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Skills & Arsenal</h1>
        <p className="text-xl text-muted-foreground">
          The tools and technologies I use to bring ideas to life.
        </p>
      </motion.div>

      <div className="space-y-16">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-6">
              <Skeleton className="h-8 w-48 bg-muted/50" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="p-4 rounded-lg border border-border bg-card space-y-3">
                    <div className="flex justify-between">
                      <Skeleton className="h-5 w-24 bg-muted/50" />
                      <Skeleton className="h-5 w-8 bg-muted/50" />
                    </div>
                    <Skeleton className="h-2 w-full rounded-full bg-muted/50" />
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : categories?.length ? (
          categories.map((category, catIndex) => (
            <motion.div 
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-primary"></span>
                {category.category}
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                    className="p-5 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all group"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium text-foreground group-hover:text-primary transition-colors">{skill.name}</span>
                      <span className="text-xs font-mono text-muted-foreground">{skill.proficiency}/5</span>
                    </div>
                    <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="h-full bg-primary rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 text-center border border-dashed border-border rounded-xl">
            <Terminal className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <h3 className="text-lg font-medium mb-1">No skills documented yet</h3>
            <p className="text-muted-foreground">Check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}