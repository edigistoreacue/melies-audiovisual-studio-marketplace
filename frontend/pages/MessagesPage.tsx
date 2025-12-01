import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Search } from "lucide-react";
import backend from "~backend/client";
import type { Message } from "~backend/message/list";

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const response = await backend.message.list({ userId: 2 });
        setMessages(response.messages);
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, []);

  const conversations = messages.reduce((acc, msg) => {
    const otherId = msg.senderId === 2 ? msg.receiverId : msg.senderId;
    if (!acc[otherId]) {
      acc[otherId] = {
        id: otherId,
        name: msg.senderId === 2 ? msg.receiverName : msg.senderName,
        avatar: msg.senderId === 2 ? msg.receiverAvatar : msg.senderAvatar,
        lastMessage: msg.content,
        unread: !msg.read && msg.receiverId === 2,
      };
    }
    return acc;
  }, {} as Record<number, any>);

  const conversationMessages = selectedConversation
    ? messages.filter(
        (m) =>
          (m.senderId === 2 && m.receiverId === selectedConversation) ||
          (m.receiverId === 2 && m.senderId === selectedConversation)
      )
    : [];

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-[#0A1A2F] mb-8">Messages</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          <Card className="lg:col-span-1 p-4 overflow-y-auto">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher une conversation..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              {Object.values(conversations).map((conv: any) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-4 rounded-lg text-left transition-colors ${
                    selectedConversation === conv.id
                      ? "bg-[#D63A3A]/10 border-[#D63A3A]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={
                        conv.avatar ||
                        "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                      }
                      alt={conv.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-[#0A1A2F] truncate">
                          {conv.name}
                        </h3>
                        {conv.unread && (
                          <span className="w-2 h-2 bg-[#D63A3A] rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {conv.lastMessage}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-2 flex flex-col">
            {selectedConversation ? (
              <>
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        conversations[selectedConversation]?.avatar ||
                        "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
                      }
                      alt={conversations[selectedConversation]?.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <h2 className="font-semibold text-[#0A1A2F]">
                      {conversations[selectedConversation]?.name}
                    </h2>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {conversationMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.senderId === 2 ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          msg.senderId === 2
                            ? "bg-[#D63A3A] text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p>{msg.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.senderId === 2
                              ? "text-white/70"
                              : "text-gray-500"
                          }`}
                        >
                          {new Date(msg.createdAt).toLocaleTimeString("fr-FR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Écrire un message..."
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          setNewMessage("");
                        }
                      }}
                    />
                    <Button className="bg-[#D63A3A] hover:bg-[#b83333]">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                Sélectionnez une conversation pour commencer
              </div>
            )}
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
