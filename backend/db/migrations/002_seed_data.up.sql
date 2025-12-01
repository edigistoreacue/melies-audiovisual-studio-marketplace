-- Insert default users
INSERT INTO users (id, email, name, avatar, user_type, phone, bio) VALUES
(1, 'marie.dupont@example.com', 'Marie Dupont', 'https://api.dicebear.com/7.x/avataaars/svg?seed=marie', 'studio', '+33 6 12 34 56 78', 'Propriétaire de studios professionnels depuis 15 ans'),
(2, 'pierre.martin@example.com', 'Pierre Martin', 'https://api.dicebear.com/7.x/avataaars/svg?seed=pierre', 'client', '+33 6 23 45 67 89', 'Réalisateur indépendant'),
(3, 'sophie.bernard@example.com', 'Sophie Bernard', 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie', 'studio', '+33 6 34 56 78 90', 'Passionnée par l''audiovisuel et l''innovation'),
(4, 'lucas.petit@example.com', 'Lucas Petit', 'https://api.dicebear.com/7.x/avataaars/svg?seed=lucas', 'client', '+33 6 45 67 89 01', 'Producteur de contenus vidéo'),
(5, 'emma.dubois@example.com', 'Emma Dubois', 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma', 'studio', '+33 6 56 78 90 12', 'Experte en production audiovisuelle'),
(6, 'admin@melies.com', 'Administrateur Méliès', 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', 'admin', '+33 6 00 00 00 00', 'Équipe Méliès');

-- Insert default studios
INSERT INTO studios (id, owner_id, name, description, category, city, address, price_per_hour, main_image, images, rating, review_count) VALUES
(1, 1, 'Studio Lumière Paris', 'Studio d''enregistrement professionnel au cœur de Paris, équipé des dernières technologies. Parfait pour vos projets musicaux, podcasts et doublages. Acoustique exceptionnelle et matériel haut de gamme.', 'Enregistrement', 'Paris', '12 Rue de la République, 75011 Paris', 150.00, 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', ARRAY['https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', 'https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800'], 4.8, 24),
(2, 3, 'Plateau TV Méliès Lyon', 'Plateau télévision complet avec cyclorama, éclairage professionnel et régie. Idéal pour tournages d''émissions, publicités et contenus web. Équipe technique disponible sur demande.', 'Plateau TV', 'Lyon', '45 Avenue Jean Jaurès, 69007 Lyon', 300.00, 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=800', ARRAY['https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=800', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'], 4.9, 18),
(3, 5, 'Studio Photo Étoile', 'Studio photo lumineux de 200m² avec fond blanc, équipement d''éclairage complet et salle de maquillage. Parfait pour shooting mode, portrait et produits. Parking privé inclus.', 'Studio Photo', 'Marseille', '23 Boulevard des Dames, 13002 Marseille', 120.00, 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800', ARRAY['https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800', 'https://images.unsplash.com/photo-1545239705-1564e58b9e4a?w=800'], 4.7, 31),
(4, 1, 'Salle Casting Montparnasse', 'Salle de casting professionnelle avec système d''enregistrement vidéo HD, attente confortable et équipement son. Située au cœur de Montparnasse, facilement accessible en métro.', 'Casting', 'Paris', '89 Boulevard Montparnasse, 75014 Paris', 80.00, 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', ARRAY['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800'], 4.6, 15),
(5, 3, 'Studio Montage Pro', 'Station de montage équipée de suite Adobe complète, DaVinci Resolve, écrans calibrés 4K et acoustique traitée. Parfait pour post-production film, pub et clip. Connexion fibre 1Gb/s.', 'Montage', 'Bordeaux', '67 Cours Victor Hugo, 33000 Bordeaux', 90.00, 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=800', ARRAY['https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=800', 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800'], 4.9, 22),
(6, 5, 'Cinéma Studio Privé', 'Salle de projection privée 40 places avec projecteur 4K, son Dolby Atmos et fauteuils premium. Idéale pour avant-premières, projections test et événements privés. Traiteur disponible.', 'Projection', 'Paris', '156 Avenue des Champs-Élysées, 75008 Paris', 250.00, 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800', ARRAY['https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800'], 5.0, 12),
(7, 1, 'Studio Podcast Moderne', 'Studio podcast clés en main avec table ronde 6 personnes, micros Shure SM7B, interface pro et traitement acoustique optimal. Régie attentante pour technicien. WiFi fibre inclus.', 'Enregistrement', 'Toulouse', '34 Rue Alsace Lorraine, 31000 Toulouse', 70.00, 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800', ARRAY['https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800'], 4.8, 28),
(8, 3, 'Green Screen Studio', 'Fond vert professionnel 8x6m avec éclairage LED sans scintillement. Équipement pour live streaming et captation multicam. Idéal pour effets spéciaux, météo, tutoriels et lives.', 'Plateau TV', 'Lille', '78 Rue Nationale, 59000 Lille', 110.00, 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800', ARRAY['https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'], 4.7, 19);

-- Insert equipment for each studio
INSERT INTO equipment (studio_id, name, icon) VALUES
(1, 'Microphones Neumann U87', 'Mic'),
(1, 'Console SSL', 'Settings'),
(1, 'Pro Tools Ultimate', 'Music'),
(1, 'Cabine isolée', 'Box'),
(2, 'Caméras Sony 4K', 'Camera'),
(2, 'Cyclorama 12m', 'Square'),
(2, 'Éclairage Arri', 'Lightbulb'),
(2, 'Régie complète', 'Monitor'),
(3, 'Flash Profoto B10', 'Zap'),
(3, 'Fonds multiples', 'Palette'),
(3, 'Loges maquillage', 'Sparkles'),
(3, 'Cuisine équipée', 'Coffee'),
(4, 'Caméras HD', 'Video'),
(4, 'Prompteur', 'FileText'),
(4, 'Salle d''attente', 'Users'),
(4, 'WiFi fibre', 'Wifi'),
(5, 'iMac Pro 27"', 'Monitor'),
(5, 'Adobe Suite', 'Film'),
(5, 'DaVinci Resolve', 'Clapperboard'),
(5, 'Stockage RAID 20To', 'HardDrive'),
(6, 'Projecteur 4K', 'Projector'),
(6, 'Son Dolby Atmos', 'Volume2'),
(6, 'Fauteuils premium', 'Armchair'),
(6, 'Climatisation', 'Wind'),
(7, 'Micros Shure SM7B', 'Mic'),
(7, 'Rode PodMic', 'Radio'),
(7, 'Interface Focusrite', 'Headphones'),
(7, 'Traitement acoustique', 'Shield'),
(8, 'Fond vert 8x6m', 'Palette'),
(8, 'Éclairage LED', 'Lightbulb'),
(8, 'Multi-caméras', 'Camera'),
(8, 'Streaming pro', 'Radio');

-- Insert bookings
INSERT INTO bookings (studio_id, client_id, start_date, end_date, total_price, status) VALUES
(1, 2, NOW() + INTERVAL '2 days', NOW() + INTERVAL '2 days' + INTERVAL '4 hours', 600.00, 'confirmed'),
(3, 4, NOW() + INTERVAL '5 days', NOW() + INTERVAL '5 days' + INTERVAL '3 hours', 360.00, 'confirmed'),
(5, 2, NOW() + INTERVAL '1 day', NOW() + INTERVAL '1 day' + INTERVAL '8 hours', 720.00, 'pending'),
(7, 4, NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days' + INTERVAL '2 hours', 140.00, 'completed'),
(2, 2, NOW() + INTERVAL '10 days', NOW() + INTERVAL '10 days' + INTERVAL '6 hours', 1800.00, 'confirmed'),
(6, 4, NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day' + INTERVAL '3 hours', 750.00, 'completed'),
(4, 2, NOW() + INTERVAL '7 days', NOW() + INTERVAL '7 days' + INTERVAL '5 hours', 400.00, 'pending');

-- Insert reviews
INSERT INTO reviews (studio_id, user_id, booking_id, rating, comment) VALUES
(7, 4, 4, 5, 'Studio parfait pour notre podcast ! Acoustique excellente et matériel au top. Marie est très professionnelle et accueillante. Je recommande vivement !'),
(6, 4, 6, 5, 'Salle de projection incroyable, nos clients ont adoré l''avant-première. Son et image parfaits, service impeccable.'),
(1, 2, 1, 5, 'Meilleur studio d''enregistrement de Paris ! Équipement professionnel et ambiance très agréable. Résultat au-delà de nos attentes.'),
(3, 4, 2, 4, 'Très bon studio photo, bien équipé et lumineux. Petit bémol sur le stationnement mais sinon parfait pour nos shootings.'),
(5, 2, 3, 5, 'Station de montage impeccable. Logiciels à jour, machine puissante, écran calibré. Exactement ce dont on avait besoin !');

-- Insert messages
INSERT INTO messages (sender_id, receiver_id, content, read) VALUES
(2, 1, 'Bonjour Marie, je suis intéressé par votre Studio Lumière pour un enregistrement la semaine prochaine. Est-il disponible mercredi après-midi ?', true),
(1, 2, 'Bonjour Pierre ! Oui le studio est disponible mercredi. Combien d''heures souhaitez-vous réserver ?', true),
(2, 1, 'Parfait ! Je voudrais réserver de 14h à 18h. Quel est le tarif exact avec 4 heures ?', true),
(1, 2, 'Pour 4 heures, cela fait 600€. Je peux vous proposer une petite réduction à 550€ pour votre première réservation. Qu''en pensez-vous ?', false),
(4, 3, 'Bonjour Sophie, votre plateau TV a l''air magnifique ! Proposez-vous aussi un service de techniciens ?', true),
(3, 4, 'Bonjour Lucas ! Merci beaucoup. Oui nous avons une équipe de 3 techniciens disponibles en option. C''est 80€/h par technicien.', true),
(4, 5, 'Salut Emma, ton studio photo est dispo samedi prochain ? On a un shooting produit prévu.', true),
(5, 4, 'Salut Lucas ! Oui samedi est libre. De combien d''heures as-tu besoin ? Je peux te faire un tarif préférentiel 😊', false),
(2, 3, 'Bonjour, je cherche un plateau pour tourner une pub. Votre studio inclut-il le matériel caméra ?', true),
(3, 2, 'Bonjour ! Oui nous avons 3 caméras Sony 4K avec optiques complètes. Tout est inclus dans le tarif horaire.', false);
