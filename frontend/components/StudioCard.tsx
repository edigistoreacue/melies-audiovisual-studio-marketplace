import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Studio } from "~backend/studio/list";

interface StudioCardProps {
  studio: Studio;
}

export default function StudioCard({ studio }: StudioCardProps) {
  return (
    <Link to={`/studio/${studio.id}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
        <div className="relative h-64 overflow-hidden">
          <img
            src={studio.mainImage}
            alt={studio.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-[#0A1A2F]">
            {studio.pricePerHour}€/h
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-[#0A1A2F] group-hover:text-[#D63A3A] transition-colors">
              {studio.name}
            </h3>
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-[#F2C94C] text-[#F2C94C]" />
              <span className="font-semibold">{studio.rating.toFixed(1)}</span>
              <span className="text-gray-500">({studio.reviewCount})</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
            <MapPin className="h-4 w-4" />
            <span>{studio.city}</span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">
            {studio.description}
          </p>
          <div className="mt-3">
            <span className="inline-block bg-[#0A1A2F]/10 text-[#0A1A2F] text-xs px-3 py-1 rounded-full">
              {studio.category}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
