import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import StudioCard from "../components/StudioCard";
import { Card } from "@/components/ui/card";
import { Mic, Tv, Camera, Users, Film, Projector } from "lucide-react";
import backend from "~backend/client";
import type { Studio } from "~backend/studio/list";

const categoryIcons = {
  Enregistrement: Mic,
  "Plateau TV": Tv,
  "Studio Photo": Camera,
  Casting: Users,
  Montage: Film,
  Projection: Projector,
};

export default function HomePage() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudios = async () => {
      try {
        const response = await backend.studio.list({});
        setStudios(response.studios.slice(0, 6));
      } catch (error) {
        console.error("Erreur lors du chargement des studios:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStudios();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <section className="relative h-[600px] bg-gradient-to-r from-[#0A1A2F] to-[#1a2f4f] text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1600')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 max-w-3xl">
            Trouvez le studio parfait pour vos projets audiovisuels
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl text-gray-200">
            Accédez à des milliers de studios professionnels partout en France
          </p>
          <SearchBar />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-[#0A1A2F] mb-8">
          Parcourir par catégorie
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(categoryIcons).map(([name, Icon]) => (
            <Link key={name} to={`/search?category=${name}`}>
              <Card className="p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group">
                <Icon className="h-12 w-12 mx-auto mb-3 text-[#0A1A2F] group-hover:text-[#D63A3A] transition-colors" />
                <h3 className="font-semibold text-sm">{name}</h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-[#0A1A2F]">
            Studios populaires
          </h2>
          <Link
            to="/search"
            className="text-[#D63A3A] hover:underline font-semibold"
          >
            Voir tout →
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studios.map((studio) => (
              <StudioCard key={studio.id} studio={studio} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-gradient-to-r from-[#0A1A2F] to-[#1a2f4f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Vous possédez un studio ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            Rejoignez notre communauté et louez votre espace aux
            professionnels de l'audiovisuel
          </p>
          <Link
            to="/dashboard"
            className="inline-block bg-[#F2C94C] text-[#0A1A2F] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#e0b83c] transition-colors"
          >
            Devenir hôte
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
