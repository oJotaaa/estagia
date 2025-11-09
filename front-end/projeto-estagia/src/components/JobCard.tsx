import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Clock, Bookmark, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { totalmem } from "os";

interface JobCardProps {
  id: string;
  titulo: string;
  empresa: string;
  localidade: string;
  data_publicacao: string;
  descricao: string;
  link: string;
  initialIsSaved?: boolean;
  onUnsave?: (jobId: string | number) => void;
}

const JobCard = ({ id, titulo, empresa, localidade, data_publicacao, descricao, link, initialIsSaved, onUnsave }: JobCardProps) => {
  const [isSaved, setIsSaved] = useState(initialIsSaved || false);

  const toggleSave = () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      console.error('Nenhum token encontrado, usuário não está logado.');
      return; // Para a execução
    }

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
    
    if (isSaved) {
      fetch(`http://127.0.0.1:8000/api/vagas/${id}/remover/`, {
        method: "DELETE",
        headers: headers
      })
      .then(response => {
        if (response.ok) {
          setIsSaved(false);
          toast.success("Vaga removida dos favoritos");

          if (onUnsave) {
            onUnsave(id);
          }
        } else {
          toast.error("Erro ao remover vaga");
        }
      })
    } else {
      fetch(`http://127.0.0.1:8000/api/vagas/${id}/salvar/`, {
        method: "POST",
        headers: headers
      })
      .then(response => {
        if (response.ok) {
          setIsSaved(true);
          toast.success("Vaga salva com sucesso!");
        } else {
          toast.error("Erro ao salvar vaga");
        }
      })
    }
  };

  const dataFormatada = new Date(data_publicacao).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })

  return (
    <Card className="hover:shadow-elegant transition-smooth group">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-smooth truncate">
              {titulo}
            </h3>
            <p className="text-muted-foreground font-medium">{empresa}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSave}
            className={isSaved ? "text-accent" : ""}
          >
            <Bookmark className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} />
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1">
            <MapPin className="h-3 w-3" />
            {localidade}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />
            {dataFormatada}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{descricao}</p>
      </CardContent>
      
      <CardFooter>
        <Button asChild className="w-full gap-2">
          <a href={link} target="_blank" rel="noopener noreferrer">
            Candidatar-se no site da empresa
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default JobCard;
