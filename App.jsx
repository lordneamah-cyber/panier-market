import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Phone, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// ==============================
//  SITE E-COMMERCE - PANIER MARKET
//  Paiement CB + Commande WhatsApp
//  Panier intégré + design pro
// ==============================

export default function PanierMarket() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // 👉 ICI tu modifies tes produits : nom, prix, image
  const products = [
    {
      id: 1,
      name: "Produit exemple 1",
      price: 2.5,
      image: "https://images.unsplash.com/photo-1600185365483-26d7f5a4c4c0",
    },
    {
      id: 2,
      name: "Produit exemple 2",
      price: 4.9,
      image: "https://images.unsplash.com/photo-1585238342028-4a6a5d4f5e8f",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0).toFixed(2);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const whatsappOrder = () => {
    const message = `Bonjour Panier Market, je souhaite commander :

${cart
      .map((p) => `- ${p.name} (${p.price}€)`)
      .join("
")}

Total: ${total}€`;

    window.open(`https://wa.me/33754388744?text=${encodeURIComponent(message)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">🛒 Panier Market</h1>

          <div className="flex items-center gap-4">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <Badge className="absolute -top-2 -right-2">{cart.length}</Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* HERO */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 shadow-sm grid md:grid-cols-2 gap-6 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold mb-3">Votre épicerie en ligne</h2>
            <p className="text-gray-600 mb-6">
              Commandez vos produits chez Panier Market et recevez-les partout en France.
            </p>
            <div className="flex gap-3">
              <Button className="rounded-2xl">Paiement CB sécurisé</Button>
              <Button variant="outline" className="rounded-2xl">
                Commande WhatsApp
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RECHERCHE */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <div className="flex items-center gap-2 bg-white p-3 rounded-2xl shadow-sm">
          <Search className="w-5 h-5 text-gray-400" />
          <Input
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-0 focus-visible:ring-0"
          />
        </div>
      </div>

      {/* PRODUITS */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <motion.div key={product.id} whileHover={{ scale: 1.02 }}>
            <Card className="rounded-2xl overflow-hidden shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.price.toFixed(2)} €</p>
                <Button
                  className="w-full rounded-2xl"
                  onClick={() => addToCart(product)}
                >
                  Ajouter au panier
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* PANIER FIXE */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="max-w-7xl mx-auto p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-semibold">
              {cart.length} article(s) dans le panier — Total : {total} €
            </p>

            <div className="flex gap-3">
              <Button className="rounded-2xl">Payer par CB</Button>
              <Button
                variant="outline"
                className="rounded-2xl flex gap-2"
                onClick={whatsappOrder}
              >
                <Phone className="w-4 h-4" /> WhatsApp
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-20 text-center text-gray-500 text-sm py-10">
        <p>© 2026 Panier Market — Livraison partout en France</p>
      </footer>
    </div>
  );
}
