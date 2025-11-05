"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  size?: string;
};

type MenuCategory = {
  title: string;
  description?: string;
  note?: string;
  items: MenuItem[];
};

export default function MenuPage() {
  const [selectedLocation, setSelectedLocation] = useState<"nove-mesto" | "vinohrady">("nove-mesto");

  const noveMestoMenu: MenuCategory[] = [
    {
      title: "LUNCH MENU",
      description: "Mon-Fri 11:30~14:00",
      items: [
        { name: "Bulgogi set", description: "Marinated beef in bulgogi soy sauce, vegetable salad, side dishes and rice", price: "219 Kč" },
        { name: "Yangnyeom chicken set", description: "Fried chicken with sweet chilli sauce, vegetable salad, side dishes and rice", price: "189 Kč" },
        { name: "Ganjang chicken set", description: "Fried chicken with sweet soy sauce, vegetable salad, side dishes and rice", price: "189 Kč" },
        { name: "SaekomDalkom chicken set", description: "Fried chicken glazed with sour sweet sauce, vegetable salad, side dishes and rice", price: "189 Kč" },
        { name: "Jeyuk bokkeum set", description: "Spicy stir-fried pork with vegetable salad, side dishes and rice", price: "199 Kč" },
        { name: "Ganjang jeyuk set", description: "Sweet-salted sauce stir-fried pork with vegetable salad, side dishes and rice", price: "199 Kč" },
        { name: "Bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies and egg (Spicy sauce is provided separately)", price: "199 Kč" },
        { name: "Bulgogi bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies, egg and marinated beef (Spicy sauce is provided separately)", price: "249 Kč" },
      ],
    },
    {
      title: "STARTERS",
      description: "Before main dish",
      items: [
        { name: "Fried dumplings", description: "6 pcs", price: "139 Kč" },
        { name: "Kimchi jeon", description: "kimchi pancake 2 pcs", price: "90 Kč" },
        { name: "Gyeran mari", description: "rolled omelette", price: "159 Kč" },
        { name: "Ggoma kimbab", description: "Rolled rice by Laver in carrot, pickled radish, and cucumber", price: "179 Kč" },
        { name: "Modum Jeon", description: "Chopped pork pancake, Pollack pancake, Pork pancake, Mushroom pancake, Zucchini pancake vegetables with egg - 5 kinds each 2pcs", price: "259 Kč" },
      ],
    },
    {
      title: "MAIN DISH (RICE, SOUP)",
      items: [
        { name: "Kimchi jjigae", description: "kimchi stew with pork and tofu with Rice", price: "279 Kč" },
        { name: "Doenjang jjigae", description: "Soybean paste stew with vegetables with Rice", price: "279 Kč" },
        { name: "Yukgaejang", description: "Spicy beef stew with Vegetables With Rice", price: "339 Kč" },
        { name: "Galbi tang", description: "White beef rib stew with glass noodle with Rice", price: "339 Kč" },
        { name: "Ttukbaegi bulgogi", description: "Marinaed beef stew with glass noodle with rice", price: "289 Kč" },
        { name: "Gamjatang", description: "Pork Backbone Stew wth Kimchi and Vegitables with Rice for 1 person", price: "339 Kč" },
        { name: "Bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies and egg (Spicy sauce is provided separately)", price: "239 Kč" },
        { name: "Bulgogi bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies, egg and marinated beef (Spicy sauce is provided separately)", price: "279 Kč" },
        { name: "Kimchi albab", description: "Mixing Rice with caviar, kimchi", price: "189 Kč" },
        { name: "Kimchi bokkeum bab", description: "Fried rice with chopped kimchi, sausage and fried egg", price: "199 Kč" },
      ],
    },
    {
      title: "MAIN DISH (NOODLE)",
      items: [
        { name: "Ramen", description: "Korean instant ramen", price: "149 Kč" },
        { name: "Jjajang ramen", description: "Korean instant noodle with black bean paste", price: "149 Kč" },
        { name: "Mul naengmyeon", description: "Cold noodles in cold beef stock served with Vegetables and boiled egg", price: "319 Kč" },
        { name: "Bibim naengmyeon", description: "Cold noodles in cold beef stock mixed with spicy sauce served with Vegetables and boiled egg", price: "319 Kč" },
      ],
    },
  ];

  const vinohradyMenu: MenuCategory[] = [
    {
      title: "LUNCH MENU",
      description: "Mon~Sat 11:30~15:30",
      items: [
        { name: "Bulgogi set", description: "Marinated beef in bulgogi soy sauce, vegetable salad, side dishes and rice", price: "229 Kč" },
        { name: "Yangnyeom chicken set", description: "Fried chicken with sweet chilli sauce, vegetable salad, side dishes and rice", price: "199 Kč" },
        { name: "Ganjang chicken set", description: "Fried chicken with sweet soy sauce, vegetable salad, side dishes and rice", price: "199 Kč" },
        { name: "Jeyuk bokkeum set", description: "Spicy stir-fried pork with vegetable salad, side dishes and rice", price: "199 Kč" },
        { name: "Tteokgalbi set", description: "Roasted beef/pork(mixed) patties, vegetable salad, side dishes and rice", price: "229 Kč" },
        { name: "Yangnyeom tofu set", description: "Fried tofu with sweet chilli sauce, vegetable salad, side dishes and rice", price: "189 Kč" },
        { name: "Ganjang tofu set", description: "Fried tofu with sweet soy sauce, vegetable salad, side dishes and rice", price: "189 Kč" },
      ],
    },
    {
      title: "STARTERS",
      description: "Before main dish",
      items: [
        { name: "Gogi mandu", description: "pork dumplings 5 pcs", price: "139 Kč" },
        { name: "Galbi mandu", description: "beef dumplings 5 pcs", price: "159 Kč" },
        { name: "Yachae mandu", description: "vegetable dumplings 6 pcs", price: "129 Kč" },
        { name: "Miso", description: "Soybean miso paste soup, spring onion, tofu", price: "60 Kč" },
        { name: "Modum Jeon", description: "Chopped pork pancake, Pollack pancake, Pork pancake, Mushroom pancake, Zucchini pancake vegetables with egg", price: "749 Kč", size: "Small(5pcs each)" },
        { name: "Modum Jeon", description: "Chopped pork pancake, Pollack pancake, Pork pancake, Mushroom pancake, Zucchini pancake vegetables with egg", price: "999 Kč", size: "Large(8pcs each)" },
        { name: "Gyeran mari", description: "rolled omelette", price: "159 Kč" },
        { name: "Kimchi jeon", description: "Fried kimchi pancake 2pcs", price: "90 Kč" },
        { name: "Kimchi jeon", description: "Fried kimchi pancake 4pcs", price: "180 Kč" },
      ],
    },
    {
      title: "MAIN DISH (RICE, SOUP, NOODLE)",
      items: [
        { name: "Kimchi jjigae", description: "kimchi stew with pork and tofu with Rice", price: "279 Kč" },
        { name: "Doenjang jjigae", description: "Soybean paste stew with vegetables with Rice", price: "279 Kč" },
        { name: "Biji jjigae", description: "Spicy ground soybean stew with kimchi + rice", price: "229 Kč" },
        { name: "Soondae guk", description: "Traditional korean soup with pork (head, sides and guts) and korean blood sausage + rice", price: "319 Kč" },
        { name: "Bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies and egg (Spicy sauce is provided separately)", price: "239 Kč" },
        { name: "Bulgogi bibimbab", description: "Korean traditional dish with rice, cooked and fried veggies, egg and marinated beef (Spicy sauce is provided separately)", price: "279 Kč" },
        { name: "Naengmyeon", description: "buckwheat noodles with cold broth, cucumber, pickled raddish and hard-boiled egg", price: "319 Kč" },
        { name: "Bibim naengmyeon", description: "buckwheat noodles with cold broth, spicy sauce, cucumber, pickled raddish and hard-boiled egg", price: "319 Kč" },
        { name: "Kimchi albab", description: "Mixing Rice with caviar, kimchi", price: "189 Kč" },
        { name: "Kimchi bokkeum bab", description: "Fried rice with chopped kimchi, sausage and fried egg", price: "199 Kč" },
      ],
    },
    {
      title: "MAIN DISH (FRIED, TTEOKBOKKI)",
      items: [
        { name: "Tteokbokki", description: "Original spicy stir-fried rice cake with chilli sauce, fishcake and hard-boiled egg", price: "189 Kč" },
        { name: "Jjajang tteokbokki", description: "Stir-fried rice cake with sweet blackbean sauce (fermented soybean), fishcake and hard-boiled egg", price: "189 Kč" },
        { name: "Rose tteobokki", description: "Stir-fried rice cake and spaghetti with cream chilli sauce, fishcake and hard-boiled egg", price: "199 Kč" },
        { name: "Cream tteokbokki", description: "Stir-fried rice cake and spaghetti with cream sauce, fishcake and hard-boiled egg", price: "199 Kč" },
        { name: "Kimmari", description: "Deep-fried glass noodles in nori (5 pcs)", price: "140 Kč" },
        { name: "Yachae", description: "Deep-fried vegetables (5pcs)", price: "150 Kč" },
      ],
    },
    {
      title: "MAIN DISH (PLATE)",
      items: [
        { name: "Bulgogi", description: "Plate of marinated beef pieces, onion, carrot and spring onions", price: "319 Kč" },
        { name: "Jeyuk bokkeum", description: "Plate of stir-fried pork pieces marinated in a spicy sauce", price: "299 Kč" },
        { name: "Golbang-e somyeon", description: "Spicy sea snails with thin noodles, dried squid, cucumber with spicy, sweet & sour sauce", price: "990 Kč" },
        { name: "Yangnyeom chicken", description: "Plate of Korean fried chicken glazed with sweet chilly sauce", price: "269 Kč" },
        { name: "Ganjang chicken", description: "Plate of korean fried chicken glazed with honey garlic sauce", price: "269 Kč" },
        { name: "Yangnyeom tofu", description: "Fried tofu with sweet chilli sauce (15 pcs)", price: "189 Kč" },
        { name: "Ganjang tofu", description: "Fried tofu with sweet soy sauce (15 pcs)", price: "189 Kč" },
        { name: "Dakttongjip", description: "Stir-Fried Chicken gizzard with onion with garlic", price: "310 Kč" },
        { name: "Squid bokkeum", description: "Stir-fried squid with spicy sauce, vegetables", price: "339 Kč" },
      ],
    },
    {
      title: "HOTPOT",
      items: [
        { name: "Kkotketang", description: "Spicy korean crab stew with radish, zucchini, onion and spring onion in hot pot", price: "959 Kč" },
        { name: "Bulgogi mushroom soup", description: "Hotpot with beef rib, glass noodle, radish and carrot with Fried Paprika, served on a Burner", price: "999 Kč" },
        { name: "Odeng tang", description: "Soup with fish cakes, cabbage, carrot, radish, onion, papper, serve on a Burner", price: "799 Kč" },
        { name: "Tofu kimchi jeongol", description: "Kimchi stew with tofu and pork", price: "849 Kč" },
        { name: "Dakbal", description: "Chicken feet in super spicy sauce, rice balls", price: "549 Kč" },
        { name: "Sulguk", description: "Traditional Korean soup with pork (head, side and guts) and korean blood sausage", price: "839 Kč" },
      ],
    },
    {
      title: "BBQ",
      items: [
        { name: "2 people set", description: "You can choose 2 portions of pork belly or marinated ribs. + vegetables, 2 bowls of rice and soybean paste soup", price: "1 050 Kč" },
        { name: "3 people set", description: "You can choose 3 servings of pork belly or marinated ribs. + vegetables, 3 bowls of rice and soybean paste soup", price: "1 450 Kč" },
        { name: "4 people set", description: "You can choose 4 servings of pork belly or marinated ribs. + vegetables, 4 bowls of rice and soybean paste soup", price: "1 850 Kč" },
        { name: "Extra pork belly", description: "", price: "300 Kč" },
        { name: "Extra marinated pork", description: "", price: "350 Kč" },
        { name: "Extra mushroom", description: "", price: "180 Kč" },
        { name: "Extra potatoes", description: "", price: "50 Kč" },
        { name: "Extra salad", description: "", price: "70 Kč" },
        { name: "Extra onion", description: "", price: "50 Kč" },
      ],
    },
    {
      title: "PRE-ORDER",
      note: "It should be ordered 1 day before",
      items: [
        { name: "Bossam", description: "Boiled pork slices with lettuce, vegetables and korean ssamjang sauce", price: "1 299 Kč" },
        { name: "Samgyetang", description: "Korean traditional soup for good health, chicken filled with ginseng, jujube, garlic and ginger", price: "499 Kč" },
        { name: "Yangnyeom gejang", description: "Marinated blue crabs with spicy chilli sauce", price: "899 Kč" },
        { name: "Jiritang", description: "Fish stew according to the day, onion, enoki mushrooms, garlic, spring onion", price: "1 199 Kč" },
        { name: "Korean table setting", description: "typical Korean cuisine: seasoned crab and grilled mackerel accompained with various side dishes, such as fermented and fried veggies, salads etc.", price: "1 400 Kč" },
      ],
    },
    {
      title: "SPECIAL HANSANG",
      note: "Only dinner time (17:00~)",
      items: [
        { name: "Spicy Deung galbi hansang", description: "Korean pork ribs, slowly braised in a spicy sauce + rice + two special side dishes", price: "369 Kč" },
        { name: "Deung galbi hansang", description: "Korean pork ribs, slowly braised in a soy sauce + rice + two special side dishes", price: "359 Kč" },
        { name: "Saengseon hansang", description: "Spicy braised fish + rice + two special side dishes", price: "369 Kč" },
        { name: "Kangdoenjang hansang", description: "Thick Korean soybean paste with vegetables + rice + two special side dishes", price: "349 Kč" },
        { name: "Bossam hansang", description: "Boiled slices of pork belly served with lettuce leaves and sauces + rice + two special side dishes", price: "369 Kč" },
        { name: "LA galbi hansang", description: "Grilled beef short ribs in Korean marinade + rice + two special side dishes", price: "369 Kč" },
      ],
    },
    {
      title: "SOUPS",
      items: [
        { name: "Miso soup", description: "Soybean miso paste soup, spring onion, and tofu", price: "" },
        { name: "Mandu egg soup", description: "Soup with dumplings, egg, and green onion", price: "" },
        { name: "Odeng soup", description: "fish cake soup with egg and green onion", price: "" },
        { name: "Hwangtae soup", description: "soup with dried pollock, egg, and green onion", price: "" },
        { name: "Beef and radish soup", description: "Beef and Korean radish soup", price: "" },
        { name: "Miyeok soup", description: "Korean seaweed soup with beef", price: "" },
      ],
    },
  ];

  const currentMenu = selectedLocation === "nove-mesto" ? noveMestoMenu : vinohradyMenu;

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
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">OUR MENU</h1>
            <p className="text-2xl font-sriracha text-brand-gray">
              Authentic Korean dishes crafted with love
            </p>
          </motion.div>
        </div>
      </section>

      {/* Location Selector */}
      <section className="bg-brand-white py-8 border-b-2 border-brand-gray sticky top-20 z-40">
        <div className="container mx-auto px-6">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setSelectedLocation("nove-mesto")}
              className={`px-8 py-3 font-bold text-lg transition-all tracking-tight ${
                selectedLocation === "nove-mesto"
                  ? "bg-brand-black text-brand-white"
                  : "bg-white text-brand-black border-2 border-brand-black hover:bg-brand-gray hover:text-brand-white hover:border-brand-gray"
              }`}
            >
              NOVÉ MĚSTO
            </button>
            <button
              onClick={() => setSelectedLocation("vinohrady")}
              className={`px-8 py-3 font-bold text-lg transition-all tracking-tight ${
                selectedLocation === "vinohrady"
                  ? "bg-brand-black text-brand-white"
                  : "bg-white text-brand-black border-2 border-brand-black hover:bg-brand-gray hover:text-brand-white hover:border-brand-gray"
              }`}
            >
              VINOHRADY
            </button>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {currentMenu.map((category, categoryIndex) => (
              <motion.div
                key={`${selectedLocation}-${categoryIndex}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="border-b border-brand-gray pb-12 last:border-0"
              >
                <div className="mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">{category.title}</h2>
                  {category.description && (
                    <p className="text-xl text-brand-gray">{category.description}</p>
                  )}
                  {category.note && (
                    <p className="text-lg text-red-600 font-bold mt-2">⚠️ {category.note}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                      className="flex justify-between items-start p-4 hover:bg-gray-50 transition-colors border-l-4 border-transparent hover:border-brand-black"
                    >
                      <div className="flex-1 pr-4">
                        <h3 className="text-xl font-bold mb-1 tracking-tight">
                          {item.name}
                          {item.size && <span className="text-sm text-brand-gray ml-2">({item.size})</span>}
                        </h3>
                        {item.description && (
                          <p className="text-brand-gray text-sm leading-relaxed">{item.description}</p>
                        )}
                      </div>
                      {item.price && (
                        <div className="text-xl font-bold whitespace-nowrap tracking-tight">{item.price}</div>
                      )}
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
            <p className="text-2xl mb-6 tracking-tight">
              Menu and prices may vary. Please contact us for the most current information.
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
