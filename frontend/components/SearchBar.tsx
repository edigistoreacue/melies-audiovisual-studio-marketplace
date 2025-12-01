import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SearchBar() {
  const navigate = useNavigate();
  const [city, setCity] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-full shadow-lg p-2 flex flex-col md:flex-row gap-2 max-w-4xl mx-auto">
      <div className="flex-1 flex items-center gap-2 px-4 py-2">
        <MapPin className="h-5 w-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Ville"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <div className="flex-1 flex items-center gap-2 px-4 py-2 border-l">
        <Calendar className="h-5 w-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Dates"
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <div className="flex-1 flex items-center gap-2 px-4 py-2 border-l">
        <Search className="h-5 w-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Type de studio"
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <Button
        onClick={handleSearch}
        className="bg-[#D63A3A] hover:bg-[#b83333] text-white rounded-full px-8"
      >
        <Search className="h-5 w-5 mr-2" />
        Rechercher
      </Button>
    </div>
  );
}
