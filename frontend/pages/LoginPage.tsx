import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Film, User, Building2 } from "lucide-react";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [accountType, setAccountType] = useState<"client" | "studio">(
    "client"
  );

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-md mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <Film className="h-16 w-16 mx-auto mb-4 text-[#0A1A2F]" />
          <h1 className="text-3xl font-bold text-[#0A1A2F] mb-2">
            {isLogin ? "Connexion" : "Créer un compte"}
          </h1>
          <p className="text-gray-600">
            {isLogin
              ? "Ravi de vous revoir !"
              : "Rejoignez la communauté Méliès"}
          </p>
        </div>

        <Card className="p-8">
          {!isLogin && (
            <div className="mb-6">
              <Label className="mb-3 block">Type de compte</Label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setAccountType("client")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    accountType === "client"
                      ? "border-[#D63A3A] bg-[#D63A3A]/10"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <User className="h-8 w-8 mx-auto mb-2 text-[#0A1A2F]" />
                  <p className="font-semibold text-sm">Client</p>
                </button>
                <button
                  onClick={() => setAccountType("studio")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    accountType === "studio"
                      ? "border-[#D63A3A] bg-[#D63A3A]/10"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Building2 className="h-8 w-8 mx-auto mb-2 text-[#0A1A2F]" />
                  <p className="font-semibold text-sm">Propriétaire</p>
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="mt-1"
              />
            </div>

            {!isLogin && (
              <>
                <div>
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Jean Dupont"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+33 6 12 34 56 78"
                    className="mt-1"
                  />
                </div>
              </>
            )}

            <Link to="/dashboard">
              <Button className="w-full bg-[#D63A3A] hover:bg-[#b83333] text-white">
                {isLogin ? "Se connecter" : "Créer mon compte"}
              </Button>
            </Link>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#D63A3A] hover:underline text-sm"
            >
              {isLogin
                ? "Pas encore de compte ? Inscrivez-vous"
                : "Déjà inscrit ? Connectez-vous"}
            </button>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
