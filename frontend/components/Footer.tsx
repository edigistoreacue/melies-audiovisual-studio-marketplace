import { Film, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0A1A2F] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Film className="h-8 w-8 text-[#F2C94C]" />
              <span className="text-2xl font-bold">Méliès</span>
            </div>
            <p className="text-gray-300 text-sm">
              La plateforme qui connecte les professionnels de l'audiovisuel
              avec les meilleurs studios.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Découvrir</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/search" className="hover:text-[#F2C94C] transition">
                  Explorer les studios
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#F2C94C] transition">
                  Devenir hôte
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Assurance et sécurité
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Centre d'aide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Nous contacter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#F2C94C] transition">
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:text-[#F2C94C] transition"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-[#F2C94C] transition"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-[#F2C94C] transition"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-[#F2C94C] transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 Méliès. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
