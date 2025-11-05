import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, Zap, Target } from "lucide-react";
import JobCard from "@/components/JobCard";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Hero Section - Simplified and Centered */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center space-y-12">
            {/* Logo and Slogan */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Estagia
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                A forma mais simples de buscar estágios e vagas de primeiro emprego em um só lugar
              </p>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Buscar por vaga..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-16 text-lg shadow-elegant"
                  />
                </div>
                <Button type="submit" size="lg" className="h-16 px-10 gap-2 text-lg">
                  <Search className="h-5 w-5" />
                  Buscar
                </Button>
              </div>
            </form>

            {/* Quick Features */}
            <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto pt-8">
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">Busca rápida</p>
              </div>
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-secondary" />
                </div>
                <p className="text-xs text-muted-foreground">Foco em iniciantes</p>
              </div>
              <div className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground">Capacitação gratuita</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
