import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, MessageCircle, MapPin, ChevronUp, Search, X, ArrowUp } from 'lucide-react';

// Menu Data - Organized by Categories
const menuData = {
  'Purani Delhi Ki Chaat': [
    { name: 'PALAK PATTA CHAAT', description: 'Butter Fried Baby Spinach Topped With Sev & Mint Sauce', price: 245, veg: true },
    { name: 'MULETHI SPECIAL PAV BHAJI', description: 'Our Special Mini Pav with Aromatic Bhaji', price: 245, veg: true },
    { name: 'BOMBAY BHEL PURI', description: 'Bhel Puri With Tangy Sauces', price: 225, veg: true },
    { name: 'PANI PURI', description: 'Water Ball Filled With Tangy, Spicy Water', price: 205, veg: true },
    { name: 'TAWA ALOO CHAAT', description: 'Diced Potato Roasted on Tawa & marinated with Lime & Chat masala, Onion, Tomato & Green Chilli', price: 205, veg: true },
    { name: 'MASALA PAPAD', description: 'Roasted Papad With Onion Tamarind Masala', price: 155, veg: true },
    { name: 'ROASTED PAPAD', description: 'Roasted Papad', price: 155, veg: true },
  ],
  'Tandoori Starters': [
    { name: 'HARA BHARA KEBAB', description: 'Spinach & Vegetable Puri Deep Fried and Served With Mint Sauce', price: 340, veg: true },
    { name: 'DAHI KE KEBAB', description: 'Kebab That Melts In Your Mouth Made With Hung Curd & Sprinkle Of Aromatic Taj Of Spice', price: 355, veg: true },
    { name: 'ALOO NAZAKAT', description: 'Scooped & Marinated Potatoes Stuffed With Paneer, Cashew, Almond & Raisin', price: 355, veg: true },
    { name: 'DAHI KE SHOLAY', description: 'Hung Curd Rolled in Sliced Bread & Deep Fried', price: 355, veg: true },
    { name: 'MUSHROOM KURKURE', description: 'Stuffed Mushroom, Cheese, Bell Pepper & Butter Fried', price: 355, veg: true },
    { name: 'TANDOORI SOYA CHATPATI CHAAP', description: 'Pickle Flavoured Tandoori Marinated Chaap Cooked In Clay Oven', price: 355, veg: true },
    { name: 'MAKHMALI SOYA CHAAP', description: 'Soya Chaap Marinated With Cashewnut & Cheese Marination, Cooked In Clay Oven', price: 360, veg: true },
    { name: 'HARI MIRCH WALI HARIYALI CHAAP', description: 'Soya Chaap Marinated With Mint, Coriander & Green Chilli Cooked In Clay Oven', price: 355, veg: true },
    { name: 'PANEER TIKKA', description: 'Marinated Paneer Cubes Cooked In Clay Oven', price: 370, veg: true },
    { name: 'ACHARI PANEER TIKKA', description: 'Paneer marinated with Achari masala cooked In Clay Oven', price: 370, veg: true },
    { name: 'HARIYALI PANEER TIKKA', description: 'Spinach, Mint & Coriander Paste Marinated Paneer Cooked In Clay Oven', price: 370, veg: true },
    { name: 'VEG PLATTER 2 PAX', description: 'Combination Of Paneer Tikka, Dahi Ke Sholay, Matar Chaupo, Hara Bhara Kebab & Aloo Nazakat', price: 465, veg: true },
  ],
  'Bhartiya Vyanjan': [
    { name: 'PANEER LABABDAR', description: 'Paneer in tomato based curry', price: 375, veg: true },
    { name: 'PANEER BUTTER MASALA', description: 'Paneer in creamy tomato gravy', price: 375, veg: true },
    { name: 'KADHAI PANEER', description: 'Paneer with bell peppers and onions', price: 375, veg: true },
    { name: 'SHAHI PANEER', description: 'Paneer in rich creamy sauce', price: 375, veg: true },
    { name: 'PANEER MAKHANI', description: 'Paneer in butter sauce', price: 375, veg: true },
    { name: 'PUDINA PALAK PANEER', description: 'Combination of Spinach Paste & Paneer', price: 375, veg: true },
    { name: 'KASOORI METHI MATAR PANEER', description: 'All Time Favourite', price: 345, veg: true },
    { name: 'KHUMB DO PYAZA', description: 'Fresh Butter Mushroom Cooked With Diced Onion & Hara Pyaaz, Tomato onion Masala', price: 375, veg: true },
    { name: 'MAKHMALI KOFTA', description: 'Cardamom Flavoured Paneer Dumplings Along With Cashewnut Tomato Gravy Tandoori', price: 375, veg: true },
    { name: 'KADHAI MUSHROOM HARA PYAAZ', description: 'kadhai mushroom hara pyaaz: tossed mushroom with onion capsicum & kadhai masala', price: 375, veg: true },
    { name: 'MATAR MUSHROOM MASALA', description: 'Fresh Butter Mushroom, Fresh Peas With Cashewnut Tomato onion Gravy', price: 345, veg: true },
    { name: 'KADHAI CHAAP', description: 'Soya Chaap Cooked With Thick, spicy tomato - onion gravy with diced bell peppers, onion petals, and aromatic kadhai spices', price: 355, veg: true },
    { name: 'SOYA CHAAP ROGANJOSH', description: 'Soya Chaap Cooked With Roganjosh Kashmiri Style Gravy', price: 355, veg: true },
    { name: 'DIWANI HANDI', description: 'Diced mix vegetables and paneer tossed with garlic onion gravy', price: 325, veg: true },
    { name: 'LASOONI CORN PALAK', description: 'Tossed Garlic with Butter Corn and spinach with onion tomato masala', price: 355, veg: true },
    { name: 'DUM ALOO PATIALA', description: 'Stuffed Aloo cooked With Tomato & Cushewnut Yoghurt Gravy', price: 325, veg: true },
    { name: 'HING JEERA ALOO', description: 'Dices Of Potato, Fresh Coriander & Cumin Seeds with Hint of Hing', price: 330, veg: true },
    { name: 'ALOO MATAR', description: 'Potato & Green Peas Cooked in Onion Tomato Gravy', price: 325, veg: true },
    { name: 'MILI JULI SABZI', description: 'Assorted Veggies Cooked With Tomato Onion Masala', price: 325, veg: true },
    { name: 'SEASONAL VEGETABLE', description: 'Seasonal Vegetables Cooked', price: 325, veg: true },
  ],
  'Momos': [
    { name: 'VEG STEAMED MOMOS', price: 210, veg: true },
    { name: 'PANEER STEAMED MOMOS', price: 240, veg: true },
    { name: 'VEG KURKURE MOMOS', price: 215, veg: true },
    { name: 'PANEER KURKURE MOMOS', price: 240, veg: true },
    { name: 'TANDOORI VEG MOMOS', price: 255, veg: true },
    { name: 'TANDOORI PANEER MOMOS', price: 265, veg: true },
    { name: 'PANEER FRIED CHILLI MOMOS', price: 265, veg: true },
  ],
  'Sizzlers': [
    { name: 'VEG MANCHURIAN DRY WITH HAKKA NOODLE SIZZLER', description: 'Veg Manchurian Balls Cooked With Soya Garlic Sauce Served With Stir-Fried Hakka Noodles', price: 310, veg: true },
    { name: 'CHILLI PANEER DRY WITH HAKKA NOODLE SIZZLER', description: 'Fried Paneer Tossed With Bell Peppers, Onion & Spicy Chilli Sauce With Stir-Fried Noodles', price: 330, veg: true },
    { name: 'CHILLI MUSHROOM DRY WITH HAKKA NOODLE SIZZLER', description: 'Fried Mushroom in Chilli Sauce With Stir-Fried Noodles', price: 330, veg: true },
  ],
  'Chinese Starters': [
    { name: 'VEG SPRING ROLLS', description: 'Fresh Herbs & Vegetable Roll Served With Sweet Chilli Sauce', price: 250, veg: true },
    { name: 'CHILLI POTATO', description: 'Deep Fried Finger Potatoes With Chilli Sauce', price: 255, veg: true },
    { name: 'HONEY CHILLI POTATO', description: 'Deep Fried Finger Potatoes With Honey And Chilli Sauce', price: 265, veg: true },
    { name: 'VEG MANCHURIAN DRY', description: 'All Time Favourite Veg Manchurian Balls In Soya Garlic Sauce', price: 265, veg: true },
    { name: 'CORN SALT N PEPPER', description: 'Batter Fried Corn With Soya Sauce And Crushed Pepper', price: 295, veg: true },
    { name: 'VEG SALT N PEPPER', description: 'Batter Fried Veggies With Soya Sauce And Crushed Pepper', price: 285, veg: true },
    { name: 'CHILLI MUSHROOM DRY', description: 'All Time Favourite Batter Fried Mushroom With Chilli Sauce', price: 320, veg: true },
    { name: 'CHILLI PANEER DRY', description: 'Fried Paneer Tossed With Bell Peppers, Onion & Spicy Chilli Sauce', price: 320, veg: true },
    { name: 'HONEY CHILLI LOTUS STEM', description: 'Crispy Fried lotus stem tossed with honey chilli sauce', price: 320, veg: true },
  ],
  'Chinese Main': [
    { name: 'VEGETABLE MANCHURIAN GRAVY', description: 'All Time Favourite Veg Manchurian Balls In Soya Garlic Sauce', price: 330, veg: true },
    { name: 'ASSORTED VEG WITH CHOICE OF SAUCE', description: 'Veggies Cooked With Hot Garlic / Schezwan / Chilli Soya', price: 330, veg: true },
    { name: 'AMERICAN CHOP SUEY', description: 'Deep Fried Noodles, Assorted Veggies, Sweet & Sour Sauce', price: 340, veg: true },
    { name: 'CHILLI PANEER GRAVY', description: 'Fried Paneer Tossed in Chilli Sauce', price: 360, veg: true },
  ],
  'Noodles & Oriental Rice': [
    { name: 'VEG FRIED RICE', description: 'Rice Cooked With Soya Sauce And Tir-bits of Vegetables', price: 220, veg: true },
    { name: 'CHILLI GARLIC FRIED RICE', description: 'The Flavour of Fresh Garlic, Chilli Sauce, Tir-bits of Vegetables', price: 235, veg: true },
    { name: 'SCHEZWAN FRIED RICE', description: 'Flavour of Schezwan Sauce And Assorted Chunks of Vegetables', price: 235, veg: true },
    { name: 'HAKKA NOODLES', description: 'Stir-fried Noodles Cooked with Assorted Jalienne Vegetables', price: 235, veg: true },
    { name: 'SCHEZWAN NOODLES', description: 'Stir-fried Noodles With Schezwan', price: 240, veg: true },
    { name: 'CHILLI GARLIC NOODLES', description: 'Noodles Cooked with Garlic, Chilli, Onion And Veggies', price: 240, veg: true },
    { name: 'SINGAPORE NOODLES', description: 'Noodles Infused With Aromatic Spices & Colourful Veggies & Fried Paneer', price: 255, veg: true },
  ],
  'Italian Main': [
    { name: 'PENNE PASTA WHITE SAUCE', description: 'Alfredo (White)', price: 315, veg: true },
    { name: 'PENNE PASTA RED SAUCE', description: 'Arrabbiata (Red)', price: 315, veg: true },
    { name: 'PENNE PASTA MIX SAUCE', description: 'Mix Sauce', price: 315, veg: true },
  ],
  'Continental Appetizers': [
    { name: 'FRENCH FRIES', description: 'Classic Fries Served Hot & Crisp', price: 165, veg: true },
    { name: 'KOREAN CHEESY GARLIC BREAD', description: 'Cheesy Garlic Bread, Filled With Creamy Cheese & Garlic Butter', price: 180, veg: true },
    { name: 'CHEESE GARLIC BREAD', description: 'Classic Garlic Bread Topped with Cheese', price: 220, veg: true },
    { name: 'BRUSCHETTA', description: 'Garlic Bread Topped With - Tomatoes, Basil & Mozzarella', price: 240, veg: true },
    { name: 'CHEESE BALLS', description: 'Jalapeno And Cheese Balls Deep Fried Served With Chilli Garlic Sauce', price: 285, veg: true },
    { name: 'CHEESY NACHOS', description: 'Mexican Nachos With Red Kidney Beans, Cheese & Salsa', price: 295, veg: true },
  ],
  'Burgers & Sandwiches': [
    { name: 'ALOO TIKKI BURGER', description: 'Aloo Pattie with Classic Mayo Served With Fries', price: 150, veg: true },
    { name: 'VEGGIE DELIGHT', description: 'Veg Pattie with Tangy Mayo Served With Fries', price: 175, veg: true },
    { name: 'GRILLED VEGETABLE S/W', description: 'Grilled Zucchini, Capsicum & Pesto Sauce Served With Fries', price: 220, veg: true },
    { name: 'VEGETABLE CLUB S/W', description: 'Lettuce, Cucumber, Tomato, Cheese & Coleslaw Served With Fries', price: 240, veg: true },
  ],
  'Pizza': [
    { name: 'PIZZA MARGHERITA', description: 'Classic Cheese Pizza With Basil', price: 285, veg: true },
    { name: 'SMOKEY BBQ VEG PIZZA', description: 'Thyme Accent Vegetable With BBQ Sauce And Mozzarella', price: 325, veg: true },
    { name: 'CORN & CHEESE', description: 'Golden Corn with Mozzarella', price: 325, veg: true },
    { name: 'FARMVILLA', description: 'Broccoli, Corn, Onion, Bell Pepper & Mozzarella', price: 355, veg: true },
    { name: 'MEXICAN FEAST', description: 'Zucchini, Jalapeno, Black Olive, Red Pepper & Capsicum', price: 355, veg: true },
    { name: 'TANDOORI PANEER PIZZA', description: 'Tandoori Mayo, Paneer Tikka, Onion, Jalapeno, Red Pepper & Mozzarella', price: 355, veg: true },
  ],
  'Naan': [
    { name: 'PLAIN NAAN', price: 65, veg: true },
    { name: 'BUTTER NAAN', price: 75, veg: true },
    { name: 'GARLIC NAAN', price: 80, veg: true },
    { name: 'ALOO NAAN', price: 100, veg: true },
    { name: 'ONION NAAN', price: 100, veg: true },
    { name: 'CHEESE GARLIC NAAN', price: 105, veg: true },
    { name: 'CHILLI CHEESE GARLIC NAAN', price: 115, veg: true },
    { name: 'MIX VEG NAAN', price: 105, veg: true },
    { name: 'PANEER NAAN', price: 105, veg: true },
    { name: 'BUTTER GARLIC NAAN', price: 105, veg: true },
  ],
  'Paratha': [
    { name: 'PUDINA PARATHA', price: 85, veg: true },
    { name: 'LACHHA PARATHA', price: 85, veg: true },
    { name: 'HARI MIRCHI PARATHA', price: 85, veg: true },
    { name: 'AJWAIN PARATHA', price: 85, veg: true },
    { name: 'ALOO PARATHA', price: 110, veg: true },
    { name: 'ALOO PYAAZ PARATHA', price: 110, veg: true },
    { name: 'PANEER PARATHA', price: 120, veg: true },
  ],
  'Kulcha': [
    { name: 'ALOO KULCHA', price: 110, veg: true },
    { name: 'ONION KULCHA', price: 110, veg: true },
    { name: 'MIX KULCHA', price: 110, veg: true },
    { name: 'ALOO PYAAZ KULCHA', price: 110, veg: true },
    { name: 'PANEER KULCHA', price: 120, veg: true },
    { name: 'AMRITSARI KULCHA', price: 120, veg: true },
  ],
  'Salads': [
    { name: 'TANDOORI MASALA ONION', description: 'Ring Onion with Special Tandoori Masala', price: 135, veg: true },
    { name: 'GREEN SALAD', description: 'Selected Fresh Picks From Garden', price: 190, veg: true },
    { name: 'CORN SALAD', description: 'American Corn Tossed with onion tomato & bell pepper tossed with lemon dressing', price: 280, veg: true },
  ],
  'Raita': [
    { name: 'BOONDI RAITA', description: 'Salted Yogurt, Gram Flour Baby Balls', price: 155, veg: true },
    { name: 'MIX RAITA', description: 'Salted Yogurt, Onion, Cucumber, Tomato & Spice Sprinkle', price: 170, veg: true },
    { name: 'PINEAPPLE RAITA', description: 'Sweet Yogurt with Pineapple Chunks', price: 190, veg: true },
  ],
  'Desserts': [
    { name: 'FUDGE BROWNIE', price: 105, veg: true },
    { name: 'BROWNIE SUNDAE', price: 150, veg: true },
  ],
  'Ice Creams': [
    { name: 'VANILLA', description: 'Scoop Of Vanilla Topped With Dark Chocolate Sauce And Some Flakes', price: 110, veg: true },
    { name: 'CHOCOLATE', description: 'Rich, Sweet And Velvety Smooth, Topped With Chocolate Chunks', price: 110, veg: true },
    { name: 'STRAWBERRY', description: 'Creamy, Sweet, And Bursting With Strawberry Flavour, Topped With Sprinkles', price: 110, veg: true },
    { name: 'BUTTERSCOTCH', description: 'Rich And Lots Of Caramelization, Topped With Caramel Chunks', price: 110, veg: true },
    { name: 'MANGO ICE CREAM', description: 'Mango Ice Cream with Mango Crushed & Sprinkle', price: 145, veg: true },
    { name: 'AMERICAN NUTS', description: 'Creamy, Sweet & Crunchy With Nuts', price: 145, veg: true },
  ],
  'Indian Sweets': [
    { name: 'GULAB JAMUN (2 PCS)', description: 'Little Indulgences Are Golden-brown, Syrup-soaked And Melt-in-your-mouth Delicious', price: 135, veg: true },
    { name: 'RASMALAI (2 PCS)', description: 'Soft, Spongy And Creamy Milk-based Dumplings Soaked In Sweetened Milk', price: 150, veg: true },
  ],
  'Hot Beverages': [
    { name: 'TEA', description: 'Warm & Soothing Flavor, Perfect For Any Time', price: 55, veg: true },
    { name: 'MASALA TEA', description: 'Home Made Indian Masala Tea', price: 70, veg: true },
    { name: 'HOT COFFEE', description: 'Espresso With Milk, Layer Of Chocolate', price: 75, veg: true },
  ],
  'Cold Beverages': [
    { name: 'FRESH LIME SODA', description: 'Lemon, Soda, Salty / Sweet', price: 115, veg: true },
    { name: 'VIRGIN MOJITO', description: 'All Time Favourite Refresher', price: 135, veg: true },
    { name: 'WATER MELON MOJITO', description: 'Watermelon Syrup, Orange Juice, Soda', price: 135, veg: true },
    { name: 'MASALA LEMONADE', description: 'Lemon, Soda with Masala', price: 135, veg: true },
    { name: 'KALA KHATTA', description: 'Jamun with Black Pepper & Salt', price: 135, veg: true },
    { name: 'BLUE LAGOON', description: 'Blue Curacao, Lemon, Soda', price: 135, veg: true },
    { name: 'GREEN APPLE LEMONADE', description: 'Green Apple, Lemon, Soda', price: 135, veg: true },
    { name: 'KIWI LEMONADE', description: 'Kiwi Crush, Lemon Juice, Cranberry Juice', price: 135, veg: true },
    { name: 'CHILLI GUAVA', description: 'Guava with Sweet Chilli & Salt', price: 135, veg: true },
    { name: 'ICED TEA', description: 'LEMON / PEACH', price: 135, veg: true },
    { name: 'LASSI', description: 'Sweet, Rose / Salted', price: 135, veg: true },
    { name: 'CLASSIC COLD COFFEE', description: 'Milk, Ice Cream, Shot Of Espresso', price: 185, veg: true },
    { name: 'SHAKE', description: 'MANGO / CHOCOLATE / STRAWBERRY / KITKAT / OREO / VANILLA', price: 185, veg: true },
    { name: 'BELGIAN DARK CHOCOLATE SHAKE', description: 'Belgian Chocolate & Milk', price: 205, veg: true },
    { name: 'COOKIE CRUMBLE SHAKE', description: 'Thick Chocolate Shake with Crunchy Cookies', price: 205, veg: true },
  ],
  'Soups': [
    { name: 'VEGETABLE CLEAR SOUP', description: 'Diced Vegetable With Aromatic Vegetable Stock', price: 195, veg: true },
    { name: 'VEGETABLE HOT & SOUR SOUP', description: 'Spicy, Sour & Chunks of Vegetable', price: 195, veg: true },
    { name: 'VEGETABLE MANCHOW SOUP', description: 'All Time Favourite Thick Soup', price: 195, veg: true },
    { name: 'SWEET CORN SOUP', description: 'Warm, Creamy Sweet Corn Soup With Veggies, Herbs & Delicate Flavors', price: 195, veg: true },
    { name: 'CREAM OF TOMATO SOUP', description: 'Rich, Creamy Tomato Soup With Herbs & Comforting Warmth', price: 195, veg: true },
    { name: 'LEMON CORIANDER SOUP', description: 'Authentic Chinese Soup With Flavor of Lemon & Coriander', price: 195, veg: true },
  ],
};

// Reusable Components
const NavBar = ({ scrolled }) => {
  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#295135] shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div className="text-2xl font-bold text-[#D4AF37]" whileHover={{ scale: 1.05 }}>
            Mulethi
          </motion.div>
          <div className="hidden md:flex gap-8 text-white">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <motion.a key={item} href={`#${item.toLowerCase()}`} whileHover={{ color: '#D4AF37' }} className="text-sm font-medium">
                {item}
              </motion.a>
            ))}
          </div>
          <div className="flex gap-3">
            <motion.a
              href="tel:+919711049282"
              whileHover={{ scale: 1.05 }}
              className="hidden sm:flex items-center gap-2 bg-[#D4AF37] text-[#295135] px-4 py-2 rounded-lg text-sm font-semibold"
            >
              <Phone size={16} /> Call
            </motion.a>
            <motion.a
              href="https://wa.me/919711049282?text=Hello%20Mulethi%20Restaurant,%20I%20would%20like%20to%20place%20an%20order."
              whileHover={{ scale: 1.05 }}
              className="bg-[#C96B35] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
            >
              <MessageCircle size={16} /> Order
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

const MenuItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="p-4 bg-white/80 backdrop-blur-sm rounded-xl hover:shadow-lg transition-shadow"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#295135]">{item.name}</h3>
            {item.veg && <span className="w-2 h-2 bg-green-600 rounded-full"></span>}
          </div>
          {item.description && <p className="text-xs text-gray-600 mt-1">{item.description}</p>}
        </div>
        <span className="text-[#D4AF37] font-bold text-sm whitespace-nowrap">₹{item.price}</span>
      </div>
    </motion.div>
  );
};

const MenuCategory = ({ title, items, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#D4AF37]/30">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-4 px-4 hover:bg-[#FFFDF8] transition"
      >
        <h2 className="text-lg font-bold text-[#295135]">{title}</h2>
        <motion.div animate={{ rotate: open ? 180 : 0 }}>
          <ChevronDown size={20} className="text-[#D4AF37]" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3 px-4 pb-4"
          >
            {items.map((item, idx) => (
              <MenuItem key={idx} item={item} index={idx} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Main App
export default function MulethlRestaurant() {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#FFFDF8] overflow-hidden">
      {/* Navigation */}
      <NavBar scrolled={scrolled} />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C] to-[#295135]/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-10 right-10 text-[#D4AF37] text-6xl opacity-20"
          >
            🌶️
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-20 left-10 text-[#C96B35] text-5xl opacity-20"
          >
            🫑
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 text-center text-white max-w-4xl px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            Authentic North Indian Flavours
            <span className="block text-[#D4AF37]">Crafted With Tradition</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Experience rich flavours, fresh ingredients, warm hospitality, and memorable dining at Mulethi Restaurant.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              className="bg-[#D4AF37] text-[#295135] px-8 py-3 rounded-lg font-bold text-lg"
            >
              View Menu
            </motion.a>
            <motion.a
              href="https://wa.me/919711049282?text=Hello%20Mulethi%20Restaurant,%20I%20would%20like%20to%20place%20an%20order."
              whileHover={{ scale: 1.05 }}
              className="bg-[#C96B35] text-white px-8 py-3 rounded-lg font-bold text-lg"
            >
              Order on WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            className="flex justify-center gap-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div>
              <div className="text-4xl font-bold text-[#D4AF37]">⭐ 4.7</div>
              <p className="text-sm text-gray-300">Google Rating</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#D4AF37]">1307+</div>
              <p className="text-sm text-gray-300">Happy Reviews</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#295135] mb-4">Our Story</h2>
            <div className="h-1 w-24 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-gradient-to-br from-[#295135] to-[#1C1C1C] rounded-2xl p-8 md:p-12 text-white mb-16 border border-[#D4AF37]/30 text-center"
          >
            <p className="text-lg leading-relaxed italic mb-6">
              India is known to the world as the land of spices. Paying homage to these herbs, we chose Mulethi, befitting our range of flavourful delectables. Mulethi is an ode to the spices of India. Our mission is to serve only good food and thus we make sure that it is freshly prepared and hygienic. We present you with a unique amalgamation of fresh produce and home style cooking from across the world.
            </p>
            <p className="text-lg leading-relaxed italic">
              We believe we are not in the business of food, but that of happiness.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            {[
              { number: '1307+', label: 'Happy Customers' },
              { number: '4.7★', label: 'Google Rating' },
              { number: '100%', label: 'Fresh Ingredients' },
              { number: '🏆', label: 'Premium Experience' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="bg-gradient-to-br from-[#295135] to-[#1C1C1C] rounded-xl p-6 text-center text-white border border-[#D4AF37]/30"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">{stat.number}</div>
                <p className="text-sm text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Specialties */}
      <section className="py-20 px-4 bg-[#FFFDF8]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#295135] mb-4">Featured Specialties</h2>
            <div className="h-1 w-24 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Paneer Butter Masala', desc: 'Creamy tomato gravy with tender paneer' },
              { name: 'Tandoori Specialties', desc: 'Clay oven magic with premium marinades' },
              { name: 'Momos Selection', desc: 'Authentic steamed & fried varieties' },
              { name: 'Naan & Breads', desc: 'Freshly baked in traditional tandoor' },
              { name: 'Chinese Selections', desc: 'Asian flavours with Indian touch' },
              { name: 'Desserts & Shakes', desc: 'Sweet indulgences and refreshments' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-[#D4AF37]/20"
                whileHover={{ y: -10 }}
              >
                <div className="h-40 bg-gradient-to-br from-[#295135] to-[#C96B35] relative overflow-hidden">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 flex items-center justify-center text-6xl opacity-20"
                  >
                    🍴
                  </motion.div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#295135] mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#295135] mb-4">Complete Digital Menu</h2>
            <div className="h-1 w-24 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-gradient-to-r from-[#295135] to-[#1C1C1C] rounded-xl p-6 mb-8 text-white"
          >
            <div className="flex items-center gap-4">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search dishes..."
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full text-white placeholder-gray-300 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </motion.div>

          <div className="bg-white rounded-xl overflow-hidden border border-[#D4AF37]/30">
            {Object.entries(menuData).map((category, idx) => (
              <MenuCategory
                key={idx}
                title={category[0]}
                items={category[1]}
                defaultOpen={idx < 2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#295135] to-[#1C1C1C]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Why Choose Mulethi</h2>
            <div className="h-1 w-24 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🌿', title: 'Fresh Ingredients', desc: 'Sourced daily for quality' },
              { icon: '👨‍🍳', title: 'Authentic Recipes', desc: 'Traditional North Indian flavours' },
              { icon: '⭐', title: 'Experienced Chefs', desc: 'Masters of culinary arts' },
              { icon: '✨', title: 'Hygienic Kitchen', desc: 'Premium food safety standards' },
              { icon: '👨‍👩‍👧‍👦', title: 'Family Friendly', desc: 'Welcoming for all ages' },
              { icon: '⚡', title: 'Fast Service', desc: 'Quick and efficient delivery' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center text-white border border-[#D4AF37]/30 hover:border-[#D4AF37] transition"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-[#FFFDF8]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#295135] mb-4">Get In Touch</h2>
            <div className="h-1 w-24 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex gap-4">
                <Phone className="text-[#D4AF37] flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-[#295135] mb-1">Call Us</h3>
                  <a href="tel:+919711049282" className="text-[#295135] hover:text-[#D4AF37]">
                    +91 9711049282
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="text-[#D4AF37] flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-[#295135] mb-1">WhatsApp Order</h3>
                  <a
                    href="https://wa.me/919711049282?text=Hello%20Mulethi%20Restaurant,%20I%20would%20like%20to%20place%20an%20order."
                    className="text-[#295135] hover:text-[#D4AF37]"
                  >
                    Order Now
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="text-[#D4AF37] flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold text-[#295135] mb-1">Location</h3>
                  <a href="https://maps.app.goo.gl/MrXdfDDRoQjEGynu7" className="text-[#295135] hover:text-[#D4AF37]">
                    Shalimar Garden, Delhi
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-8 border border-[#D4AF37]/30"
            >
              <h3 className="font-bold text-[#295135] mb-6 text-lg">Opening Hours</h3>
              <div className="space-y-3 text-[#295135]">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">11:00 AM - 12:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold">11:00 AM - 11:00 PM</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#295135] to-[#1C1C1C] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#D4AF37] mb-4">Mulethi</h2>
              <p className="text-gray-300 text-sm">Premium North Indian Cuisine in Shalimar Garden</p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-[#D4AF37]">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#home" className="hover:text-[#D4AF37]">Home</a></li>
                <li><a href="#menu" className="hover:text-[#D4AF37]">Menu</a></li>
                <li><a href="#contact" className="hover:text-[#D4AF37]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-[#D4AF37]">Follow Us</h3>
              <div className="flex gap-4">
                {['📘', '📷', '🐦'].map((icon, idx) => (
                  <motion.a key={idx} href="#" whileHover={{ scale: 1.2 }} className="text-2xl">
                    {icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-[#D4AF37]/30 pt-8 text-center text-sm text-gray-300">
            <p>&copy; 2024 Mulethi Restaurant. All rights reserved. Premium North Indian Dining Experience.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <motion.a
        href="tel:+919711049282"
        className="fixed bottom-8 left-8 bg-[#295135] text-white p-4 rounded-full shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone size={24} />
      </motion.a>

      <motion.a
        href="https://wa.me/919711049282?text=Hello%20Mulethi%20Restaurant,%20I%20would%20like%20to%20place%20an%20order."
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={24} />
      </motion.a>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-8 bg-[#D4AF37] text-[#295135] p-4 rounded-full shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}