import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Building2, Calendar, TrendingUp } from "lucide-react";
import backend from "~backend/client";
import type { User } from "~backend/user/list";
import type { Studio } from "~backend/studio/list";
import type { Booking } from "~backend/booking/list";

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [studios, setStudios] = useState<Studio[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [usersData, studiosData, bookingsData] = await Promise.all([
          backend.user.list(),
          backend.studio.list({}),
          backend.booking.list({}),
        ]);

        setUsers(usersData.users);
        setStudios(studiosData.studios);
        setBookings(bookingsData.bookings);
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const stats = [
    {
      label: "Utilisateurs totaux",
      value: users.length,
      icon: Users,
      color: "text-[#D63A3A]",
    },
    {
      label: "Studios actifs",
      value: studios.length,
      icon: Building2,
      color: "text-[#F2C94C]",
    },
    {
      label: "Réservations",
      value: bookings.length,
      icon: Calendar,
      color: "text-[#0A1A2F]",
    },
    {
      label: "Revenu total",
      value: `${bookings.reduce((sum, b) => sum + b.totalPrice, 0)}€`,
      icon: TrendingUp,
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#0A1A2F] mb-8">
          Administration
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

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="bg-white">
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="studios">Studios</TabsTrigger>
            <TabsTrigger value="bookings">Réservations</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
              </div>
            ) : (
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Date création
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  user.avatar ||
                                  "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                                }
                                alt={user.name}
                                className="w-10 h-10 rounded-full"
                              />
                              <span className="font-medium">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {user.email}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs ${
                                user.userType === "admin"
                                  ? "bg-purple-100 text-purple-700"
                                  : user.userType === "studio"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-green-100 text-green-700"
                              }`}
                            >
                              {user.userType}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {new Date(user.createdAt).toLocaleDateString(
                              "fr-FR"
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="studios" className="space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {studios.map((studio) => (
                  <Card key={studio.id} className="p-6">
                    <div className="flex items-start gap-4">
                      <img
                        src={studio.mainImage}
                        alt={studio.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#0A1A2F] mb-1">
                          {studio.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {studio.city} • {studio.category}
                        </p>
                        <p className="text-sm font-semibold text-[#D63A3A]">
                          {studio.pricePerHour}€/h
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#D63A3A] border-r-transparent" />
              </div>
            ) : (
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Studio
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Prix
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium">
                            #{booking.id}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            Studio #{booking.studioId}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {new Date(booking.startDate).toLocaleDateString(
                              "fr-FR"
                            )}
                          </td>
                          <td className="px-6 py-4 font-semibold">
                            {booking.totalPrice}€
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs ${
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
                          </td>
                          <td className="px-6 py-4">
                            <Button variant="outline" size="sm">
                              Voir
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
