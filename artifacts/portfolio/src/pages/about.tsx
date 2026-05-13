import { motion } from "framer-motion";
import { Mail, Globe, User, Languages } from "lucide-react";

const personalInfo = {
  name: "Annu Rajawat",
  email: "annurajawat999@gmail.com",
  languages: ["Hindi", "English"],
  role: "Developer & Designer",
  bio: "I'm Annu Rajawat, a passionate developer who loves building clean, purposeful software. I enjoy turning complex problems into simple, intuitive digital products — from the database layer all the way to the user interface.",
  interests: [
    "Full-Stack Web Development",
    "UI/UX Design",
    "Open Source Contribution",
    "Building Developer Tools",
    "Learning New Technologies",
  ],
};

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | string[];
}) {
  return (
    <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card/50 hover:border-primary/30 hover:bg-card transition-all">
      <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="text-xs font-mono text-muted-foreground mb-1 uppercase tracking-widest">{label}</p>
        {Array.isArray(value) ? (
          <div className="flex flex-wrap gap-2 mt-1">
            {value.map((v) => (
              <span key={v} className="px-2 py-0.5 text-sm font-medium rounded-md bg-secondary text-secondary-foreground">
                {v}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-base font-semibold text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">About Me</h1>
        <p className="text-xl text-muted-foreground">
          A little bit about who I am, how to reach me, and what drives me.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Avatar + bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1 flex flex-col items-center lg:items-start gap-6"
        >
          <div className="relative">
            <div className="h-36 w-36 rounded-2xl bg-gradient-to-br from-primary/30 to-blue-500/30 border border-primary/20 flex items-center justify-center">
              <span className="text-5xl font-extrabold text-primary tracking-tight select-none">AR</span>
            </div>
            <div className="absolute -inset-2 bg-primary/10 blur-2xl rounded-full z-[-1]"></div>
          </div>
          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-bold">{personalInfo.name}</h2>
            <p className="text-muted-foreground font-mono text-sm mt-1">{personalInfo.role}</p>
          </div>
          <p className="text-muted-foreground leading-relaxed text-center lg:text-left">
            {personalInfo.bio}
          </p>
        </motion.div>

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          <InfoCard icon={User} label="Full Name" value={personalInfo.name} />
          <InfoCard icon={Mail} label="Email" value={personalInfo.email} />
          <InfoCard icon={Languages} label="Languages" value={personalInfo.languages} />
          <InfoCard icon={Globe} label="Available For" value="Remote & Freelance Opportunities" />

          {/* Interests */}
          <div className="mt-4 p-5 rounded-xl border border-border bg-card/50">
            <p className="text-xs font-mono text-muted-foreground mb-4 uppercase tracking-widest">Interests</p>
            <ul className="space-y-3">
              {personalInfo.interests.map((interest, i) => (
                <motion.li
                  key={interest}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3 text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0"></span>
                  {interest}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
