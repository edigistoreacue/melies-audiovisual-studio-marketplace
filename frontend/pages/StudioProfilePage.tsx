import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, MapPin, Calendar, Clock } from "lucide-react";
import * as Icons from "lucide-react";
import backend from "~backend/client";
import type { StudioDetails } from "~backend/studio/get";
import type { Review } from "~backend/review/list";

export default function StudioProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [studio, setStudio] = useState<StudioDetails | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;

      try {
        const [studioData, reviewsData] = await Promise.all([
          backend.studio.get({ id: Number(id) }),
          backend.review.list({ studioId: Number(id) }),
        ]);

        setStudio(studioData);
        setReviews(reviewsData.reviews);
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F7F7]">
        <Header />
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
        </div>
      </div>
    );
  }

  if (!studio) {
    return (
      <div className="min-h-screen bg-[#F7F7F7]">
        <Header />
        <div className="text-center py-12">
          <p className="text-gray-600">Studio non trouvé</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
          <div className="lg:col-span-3">
            <img
              src={studio.mainImage}
              alt={studio.name}
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {studio.images.slice(1, 3).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${studio.name} ${i + 2}`}
                className="w-full h-44 object-cover rounded-2xl"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-[#0A1A2F] mb-2">
                    {studio.name}
                  </h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-[#F2C94C] text-[#F2C94C]" />
                      <span className="font-semibold">
                        {studio.rating.toFixed(1)}
                      </span>
                      <span>({studio.reviewCount} avis)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-5 w-5" />
                      <span>{studio.city}</span>
                    </div>
                  </div>
                </div>
                <span className="inline-block bg-[#0A1A2F] text-white text-xs px-4 py-2 rounded-full">
                  {studio.category}
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">
                {studio.description}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                Équipements
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {studio.equipment.map((eq) => {
                  const IconComponent =
                    Icons[eq.icon as keyof typeof Icons] || Icons.Box;
                  return (
                    <div key={eq.id} className="flex items-center gap-3">
                      {/* @ts-ignore */}
                      <IconComponent className="h-5 w-5 text-[#D63A3A]" />
                      <span className="text-gray-700">{eq.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                Localisation
              </h2>
              <p className="text-gray-700">{studio.address}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                Avis des clients
              </h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex items-start gap-4">
                      <img
                        src={
                          review.userAvatar ||
                          "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                        }
                        alt={review.userName}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{review.userName}</h4>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-[#F2C94C] text-[#F2C94C]"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm">
                          {review.comment}
                        </p>
                        <p className="text-gray-400 text-xs mt-2">
                          {new Date(review.createdAt).toLocaleDateString(
                            "fr-FR"
                          )}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="mb-6">
                <div className="text-3xl font-bold text-[#0A1A2F] mb-1">
                  {studio.pricePerHour}€
                  <span className="text-base font-normal text-gray-600">
                    /heure
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <Calendar className="h-5 w-5" />
                  <span>Disponible toute l'année</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="h-5 w-5" />
                  <span>Réservation instantanée</span>
                </div>
              </div>

              <Link to="/dashboard">
                <Button className="w-full bg-[#D63A3A] hover:bg-[#b83333] text-white text-lg py-6">
                  Réserver maintenant
                </Button>
              </Link>

              <p className="text-center text-sm text-gray-500 mt-4">
                Vous ne serez pas débité immédiatement
              </p>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
