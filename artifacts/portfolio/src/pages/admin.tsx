import { useListProjects, useListSkills, useCreateProject, useDeleteProject, useCreateSkill, useDeleteSkill, useGetProject, useUpdateProject, getListProjectsQueryKey, getListSkillsQueryKey, getGetProjectQueryKey } from "@workspace/api-client-react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, Plus, Loader2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

function EditProjectModal({ projectId }: { projectId: number }) {
  const { data: project, isLoading } = useGetProject(projectId, {
    query: {
      enabled: !!projectId,
      queryKey: getGetProjectQueryKey(projectId)
    }
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();
  const updateProject = useUpdateProject();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen && project) {
      setTitle(project.title);
      setDescription(project.description);
    }
  };

  const handleUpdate = () => {
    updateProject.mutate({ id: projectId, data: { title, description } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetProjectQueryKey(projectId) });
        setOpen(false);
        toast({ title: "Project updated" });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Edit className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <Loader2 className="animate-spin h-6 w-6 mx-auto" />
        ) : (
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <Button onClick={handleUpdate} disabled={updateProject.isPending} className="w-full">
              {updateProject.isPending ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : "Save Changes"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function Admin() {

  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: projects, isLoading: projectsLoading } = useListProjects({ query: { queryKey: getListProjectsQueryKey() } });
  const { data: skills, isLoading: skillsLoading } = useListSkills({ query: { queryKey: getListSkillsQueryKey() } });
  
  const createProject = useCreateProject();
  const deleteProject = useDeleteProject();
  const createSkill = useCreateSkill();
  const deleteSkill = useDeleteSkill();

  const [newProject, setNewProject] = useState({ title: "", description: "" });
  const [newSkill, setNewSkill] = useState({ name: "", category: "", proficiency: 3 });

  const handleCreateProject = () => {
    if (!newProject.title || !newProject.description) return;
    createProject.mutate({ data: { title: newProject.title, description: newProject.description, techStack: [] } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        setNewProject({ title: "", description: "" });
        toast({ title: "Project created" });
      }
    });
  };

  const handleDeleteProject = (id: number) => {
    deleteProject.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
        toast({ title: "Project deleted" });
      }
    });
  };

  const handleCreateSkill = () => {
    if (!newSkill.name || !newSkill.category) return;
    createSkill.mutate({ data: newSkill }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListSkillsQueryKey() });
        setNewSkill({ name: "", category: "", proficiency: 3 });
        toast({ title: "Skill created" });
      }
    });
  };

  const handleDeleteSkill = (id: number) => {
    deleteSkill.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListSkillsQueryKey() });
        toast({ title: "Skill deleted" });
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <section>
          <h2 className="text-2xl font-bold mb-4">Projects</h2>
          <div className="space-y-4 mb-6">
            {projectsLoading ? <Loader2 className="animate-spin" /> : projects?.map(p => (
              <div key={p.id} className="flex items-center justify-between p-4 border rounded bg-card">
                <span>{p.title}</span>
                <div className="flex items-center">
                  <EditProjectModal projectId={p.id} />
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteProject(p.id)} disabled={deleteProject.isPending}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input placeholder="Title" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} />
            <Input placeholder="Description" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} />
            <Button onClick={handleCreateProject} disabled={createProject.isPending}><Plus className="h-4 w-4" /></Button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Skills</h2>
          <div className="space-y-4 mb-6">
            {skillsLoading ? <Loader2 className="animate-spin" /> : skills?.map(s => (
              <div key={s.id} className="flex items-center justify-between p-4 border rounded bg-card">
                <span>{s.name} ({s.category})</span>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteSkill(s.id)} disabled={deleteSkill.isPending}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input placeholder="Name" value={newSkill.name} onChange={e => setNewSkill({...newSkill, name: e.target.value})} />
            <Input placeholder="Category" value={newSkill.category} onChange={e => setNewSkill({...newSkill, category: e.target.value})} />
            <Button onClick={handleCreateSkill} disabled={createSkill.isPending}><Plus className="h-4 w-4" /></Button>
          </div>
        </section>
      </div>
    </div>
  );
}