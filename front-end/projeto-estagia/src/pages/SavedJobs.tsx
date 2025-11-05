import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState<any[]>([]);

useEffect(() => {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    console.error('Nenhum token encontrado, usuário não está logado.');
    return; 
  }

  fetch('http://127.0.0.1:8000/api/vagas/salvas/', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    }
  })
  .then(response => {
    if (response.ok) {
      return response.json();
    }
    throw new Error('Falha ao buscar vagas salvas.');
  })
  .then(data => {
    setSavedJobs(data); 
  })
  .catch(error => {
    console.error('Erro ao buscar vagas salvas:', error);
  });

}, []);

  const handleJobRemoved = (idToRemove: string | number) => {
    setSavedJobs(currentJobs => currentJobs.filter(job => job.id !== idToRemove))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Vagas Salvas</h1>
          <p className="text-muted-foreground">
            Você tem {savedJobs.length} {savedJobs.length === 1 ? 'vaga salva' : 'vagas salvas'}
          </p>
        </div>

        {savedJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedJobs.map((job) => (
              <JobCard key={job.id} {...job} initialIsSaved={true} onUnsave={handleJobRemoved} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Bookmark className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold">Nenhuma vaga salva ainda</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Quando você encontrar vagas interessantes, clique no ícone de favorito para salvá-las aqui
            </p>
            <Button asChild className="mt-4">
              <a href="/">Buscar vagas</a>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
