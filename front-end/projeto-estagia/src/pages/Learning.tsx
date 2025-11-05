import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, BookOpen, Video, FileText, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

const Learning = () => {
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/cursos/')
      .then(response => response.json())
      .then(data => {
        setCursos(data);
      });
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium">
            <Sparkles className="h-4 w-4" />
            Capacita+
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Desenvolva suas habilidades
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cursos gratuitos, trilhas de aprendizado e dicas de carreira para você conquistar sua vaga
          </p>
        </div>

        {/* Courses Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Cursos e certificações gratuitas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cursos.map((course) => {
              return (
                <Card key={course.id} className="hover:shadow-elegant transition-smooth flex flex-col justify-between">

                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{course.nivel}</Badge>
                    </div>
                    <CardTitle className="text-lg">{course.titulo}</CardTitle>
                    <CardDescription>{course.provedor}</CardDescription>
                    <p className="text-sm text-muted-foreground">{course.descricao}</p>
                  </CardHeader>

                  <div className="p-6 pt-0">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Badge variant="secondary">{course.tipo}</Badge>
                      <span>{course.duracao_horas} Horas</span>
                    </div>
                    <Button asChild className="w-full gap-2">
                      <a href={course.link} target="_blank" rel="noopener noreferrer">
                        Acessar curso
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;
