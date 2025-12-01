import { Link } from "react-router-dom";
import { Film, User, MessageSquare, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Film className="h-8 w-8 text-[#0A1A2F]" />
            <span className="text-2xl font-bold text-[#0A1A2F]">Méliès</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/search"
              className="text-gray-700 hover:text-[#0A1A2F] transition-colors"
            >
              Explorer
            </Link>
            <Link
              to="/dashboard"
              className="text-gray-700 hover:text-[#0A1A2F] transition-colors"
            >
              Devenir hôte
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/messages">
              <Button variant="ghost" size="icon">
                <MessageSquare className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <LayoutDashboard className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="outline"
                className="border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white"
              >
                <User className="h-4 w-4 mr-2" />
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
