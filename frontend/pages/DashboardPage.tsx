import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Euro,
  Star,
  MessageSquare,
  TrendingUp,
  Clock,
} from "lucide-react";
import backend from "~backend/client";
import type { Booking } from "~backend/booking/list";

export default function DashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await backend.booking.list({ clientId: 2 });
        setBookings(response.bookings);
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  const stats = [
    {
      label: "Réservations actives",
      value: bookings.filter((b) => b.status === "confirmed").length,
      icon: Calendar,
      color: "text-[#D63A3A]",
    },
    {
      label: "Total dépensé",
      value: `${bookings.reduce((sum, b) => sum + b.totalPrice, 0)}€`,
      icon: Euro,
      color: "text-[#F2C94C]",
    },
    {
      label: "Avis laissés",
      value: "3",
      icon: Star,
      color: "text-[#0A1A2F]",
    },
    {
      label: "Messages",
      value: "5",
      icon: MessageSquare,
      color: "text-[#D63A3A]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#0A1A2F] mb-8">
          Tableau de bord
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-[#0A1A2F]">
                    {stat.value}
                  </p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="bg-white">
            <TabsTrigger value="bookings">Mes réservations</TabsTrigger>
            <TabsTrigger value="profile">Mon profil</TabsTrigger>
            <TabsTrigger value="stats">Statistiques</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
              </div>
            ) : (
              bookings.map((booking) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-[#0A1A2F]">
                          Studio #{booking.studioId}
                        </h3>
                        <span
                          className={`text-xs px-3 py-1 rounded-full ${
                            booking.status === "confirmed"
                              ? "bg-green-100 text-green-700"
                              : booking.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : booking.status === "completed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {booking.status === "confirmed"
                            ? "Confirmée"
                            : booking.status === "pending"
                            ? "En attente"
                            : booking.status === "completed"
                            ? "Terminée"
                            : "Annulée"}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(booking.startDate).toLocaleDateString(
                              "fr-FR"
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>
                            {new Date(booking.startDate).toLocaleTimeString(
                              "fr-FR",
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Euro className="h-4 w-4" />
                          <span>{booking.totalPrice}€</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Voir détails
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="profile">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-[#0A1A2F] mb-6">
                Informations personnelles
              </h2>
              <div className="flex items-center gap-6 mb-6">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=pierre"
                  alt="Avatar"
                  className="w-24 h-24 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-semibold">Pierre Martin</h3>
                  <p className="text-gray-600">pierre.martin@example.com</p>
                  <p className="text-gray-600">+33 6 23 45 67 89</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#0A1A2F] mb-2">Bio</h4>
                  <p className="text-gray-700">
                    Réalisateur indépendant passionné par la création de
                    contenus audiovisuels innovants.
                  </p>
                </div>
                <Button className="bg-[#D63A3A] hover:bg-[#b83333]">
                  Modifier mon profil
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="stats">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-[#0A1A2F] mb-6">
                Statistiques
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">
                      Réservations ce mois
                    </span>
                    <span className="font-semibold text-[#0A1A2F]">3</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#D63A3A] h-2 rounded-full"
                      style={{ width: "60%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Budget dépensé</span>
                    <span className="font-semibold text-[#0A1A2F]">
                      2610€ / 5000€
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#F2C94C] h-2 rounded-full"
                      style={{ width: "52%" }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span>+15% par rapport au mois dernier</span>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
