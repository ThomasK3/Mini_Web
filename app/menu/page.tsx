"use client";

import { motion } from "framer-motion";

export default function MenuPage() {
  const menuCategories = [
    {
      title: "LUNCH SETS",
      description: "Quick and delicious lunch options",
      items: [
        { name: "Bibimbap Set", description: "Mixed rice bowl with vegetables and egg", price: "180 Kč" },
        { name: "Bulgogi Set", description: "Marinated beef with rice and sides", price: "200 Kč" },
        { name: "Kimchi Jjigae Set", description: "Spicy kimchi stew with rice", price: "170 Kč" },
      ],
    },
    {
      title: "KOREAN BBQ",
      description: "Grill your own meat at the table",
      items: [
        { name: "Bulgogi", description: "Marinated beef slices", price: "450 Kč" },
        { name: "Samgyeopsal", description: "Pork belly slices", price: "380 Kč" },
        { name: "Galbi", description: "Marinated short ribs", price: "520 Kč" },
        { name: "BBQ Combo", description: "Selection of meats for sharing", price: "890 Kč" },
      ],
    },
    {
      title: "JJIGAE (STEWS)",
      description: "Traditional Korean stews",
      items: [
        { name: "Kimchi Jjigae", description: "Spicy kimchi stew with pork and tofu", price: "280 Kč" },
        { name: "Sundubu Jjigae", description: "Soft tofu stew with seafood or meat", price: "300 Kč" },
        { name: "Doenjang Jjigae", description: "Soybean paste stew with vegetables", price: "270 Kč" },
        { name: "Budae Jjigae", description: "Army stew with sausage and noodles", price: "350 Kč" },
      ],
    },
    {
      title: "HOTPOTS",
      description: "Sharing pots for the table",
      items: [
        { name: "Galbitang", description: "Short rib soup with clear broth", price: "380 Kč" },
        { name: "Gamjatang", description: "Pork bone soup with potatoes", price: "420 Kč" },
        { name: "Shabu-Shabu", description: "Cook your own meat and vegetables", price: "480 Kč" },
      ],
    },
    {
      title: "KOREAN FRIED CHICKEN",
      description: "Crispy and flavorful",
      items: [
        { name: "Original Fried Chicken", description: "Classic crispy chicken", price: "320 Kč" },
        { name: "Yangnyeom Chicken", description: "Sweet and spicy glazed", price: "340 Kč" },
        { name: "Soy Garlic Chicken", description: "Savory soy garlic flavor", price: "340 Kč" },
        { name: "Half & Half", description: "Two flavors combo", price: "350 Kč" },
      ],
    },
    {
      title: "MAIN DISHES",
      description: "Korean favorites",
      items: [
        { name: "Bibimbap", description: "Mixed rice with vegetables and egg", price: "290 Kč" },
        { name: "Dolsot Bibimbap", description: "Hot stone pot bibimbap", price: "320 Kč" },
        { name: "Japchae", description: "Stir-fried glass noodles", price: "280 Kč" },
        { name: "Tteokbokki", description: "Spicy rice cakes", price: "250 Kč" },
        { name: "Korean Dumplings", description: "Steamed or fried mandu", price: "220 Kč" },
      ],
    },
    {
      title: "BEVERAGES",
      description: "Drinks to complement your meal",
      items: [
        { name: "Soju", description: "Korean rice liquor", price: "180 Kč" },
        { name: "Makgeolli", description: "Rice wine", price: "150 Kč" },
        { name: "Korean Beer", description: "Hite, Cass, or OB", price: "80 Kč" },
        { name: "Soft Drinks", description: "Cola, Sprite, Fanta", price: "50 Kč" },
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-black text-brand-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">OUR MENU</h1>
            <p className="text-2xl font-sriracha text-brand-gray">
              Authentic Korean dishes crafted with love
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {menuCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border-b border-brand-gray pb-12 last:border-0"
              >
                <div className="mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold mb-2">{category.title}</h2>
                  <p className="text-xl text-brand-gray">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                      className="flex justify-between items-start p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                        <p className="text-brand-gray">{item.description}</p>
                      </div>
                      <div className="text-xl font-bold ml-4">{item.price}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-gray text-brand-white py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-2xl mb-6">
              Prices may vary by location. Please contact us for the most current menu.
            </p>
            <p className="text-lg text-gray-300">
              * Vegetarian and vegan options available upon request
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
