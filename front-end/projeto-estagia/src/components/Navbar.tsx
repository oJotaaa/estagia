import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Bookmark, Bell, Sparkles, User } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

useEffect(() => {
  const checkAuthToken = () => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  };

  checkAuthToken();

  window.addEventListener('storage', checkAuthToken);

  return () => {
    window.removeEventListener('storage', checkAuthToken);
  };

  }, []);


  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');

    setIsLoggedIn(false);

    navigate('/');
  }
  
  const navItems = [
    { path: "/", label: "Buscar Vagas", icon: Search },
    { path: "/capacita", label: "Capacita+", icon: Sparkles },
    { path: "/saved", label: "Vagas Salvas", icon: Bookmark },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="gradient-hero rounded-lg p-2">
              <Search className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Estagia
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Bloco de Lógica de Login/Logout */}
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              // Se 'isLoggedIn' for VERDADEIRO (estamos logados)...
              <Button onClick={handleLogout} variant="ghost">
                Sair
              </Button>
            ) : (
              // Se 'isLoggedIn' for FALSO (estamos deslogados)...
              <Button asChild>
                <Link to="/auth">
                  Entrar / Cadastrar
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-around pb-3 space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="flex-1">
                <Button
                  variant={isActive(item.path) ? "default" : "ghost"}
                  className="w-full gap-1 text-xs px-2"
                  size="sm"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
