import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StudioCard from "../components/StudioCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import backend from "~backend/client";
import type { Studio } from "~backend/studio/list";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: searchParams.get("city") || "",
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  });

  useEffect(() => {
    const loadStudios = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (filters.city) params.city = filters.city;
        if (filters.category) params.category = filters.category;
        if (filters.minPrice) params.minPrice = Number(filters.minPrice);
        if (filters.maxPrice) params.maxPrice = Number(filters.maxPrice);

        const response = await backend.studio.list(params);
        setStudios(response.studios);
      } catch (error) {
        console.error("Erreur lors du chargement des studios:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStudios();
  }, [filters]);

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (filters.city) params.set("city", filters.city);
    if (filters.category) params.set("category", filters.category);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-[#0A1A2F]">
            {studios.length} studios disponibles
          </h1>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-[#0A1A2F]"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filtres
          </Button>
        </div>

        {showFilters && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="city">Ville</Label>
                <Input
                  id="city"
                  value={filters.city}
                  onChange={(e) =>
                    setFilters({ ...filters, city: e.target.value })
                  }
                  placeholder="Paris, Lyon..."
                />
              </div>
              <div>
                <Label htmlFor="category">Catégorie</Label>
                <Select
                  value={filters.category}
                  onValueChange={(value) =>
                    setFilters({ ...filters, category: value })
                  }
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Toutes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    <SelectItem value="Enregistrement">
                      Enregistrement
                    </SelectItem>
                    <SelectItem value="Plateau TV">Plateau TV</SelectItem>
                    <SelectItem value="Studio Photo">Studio Photo</SelectItem>
                    <SelectItem value="Casting">Casting</SelectItem>
                    <SelectItem value="Montage">Montage</SelectItem>
                    <SelectItem value="Projection">Projection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="minPrice">Prix min (€/h)</Label>
                <Input
                  id="minPrice"
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, minPrice: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="maxPrice">Prix max (€/h)</Label>
                <Input
                  id="maxPrice"
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, maxPrice: e.target.value })
                  }
                  placeholder="500"
                />
              </div>
            </div>
            <Button
              onClick={applyFilters}
              className="mt-4 bg-[#D63A3A] hover:bg-[#b83333]"
            >
              Appliquer les filtres
            </Button>
          </div>
        )}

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

        {!loading && studios.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Aucun studio ne correspond à vos critères
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
