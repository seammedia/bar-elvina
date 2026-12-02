// The menus as real text, so Google (and guests on slow phones) can read every dish.
// Source PDFs from Margie, WhatsApp 2 Dec 2026 (Clients/bar-elvina/assets/from-margie-2026-12-02/):
// "a la carte summer menu.pdf", "December '26 Set Menus.pdf", "Nov '26 Drinks Menu.pdf", "Dec '26 Wine menu .pdf".
// Copy dish names and prices exactly as printed. When a PDF changes, update this file and the PDF in /public/menus.

export type MenuItem = { name: string; price?: string; note?: string };
export type MenuGroup = { title: string; note?: string; items: MenuItem[] };

export const FOOD: MenuGroup[] = [
  {
    title: "To start",
    items: [
      { name: "Marinated Tuscan Olives", price: "9" },
      { name: "Sydney Rock Oysters, Eschalot Mignonette", price: "6 ea" },
      { name: "Chargrilled Roast Garlic Bread", price: "9" },
      { name: "Taramasalata, Bottarga", price: "17" },
      { name: "White Bean Dip, Fried Capers, Herb Oil", price: "12" },
    ],
  },
  {
    title: "Small plates",
    items: [
      { name: "Chargrilled Octopus Gilda, Gordal Olive, Guindilla, Lemon", price: "8 ea" },
      { name: "Jamon Croquettes, Piquillo Pepper Aioli", price: "14" },
      { name: "King Prawns, Nduja Butter", price: "36" },
      { name: "Jersey Halloumi, Honey, Hazelnut", price: "18" },
      { name: "Roast Artichokes, Shaved Comte, Salsa Verde", price: "26" },
      { name: "Beef Tonnato, Fried Capers, Parsley", price: "28" },
    ],
  },
  {
    title: "Larger plates",
    items: [
      { name: "Pasta alla Vodka, Stracciatella", price: "28" },
      { name: "Market Fish, White Bean Puree, Pine Nuts, Dill", price: "39" },
      { name: "Spatchcock, Chargrilled Peach, Fennel, Mint", price: "49" },
      { name: "250g Tajima Wagyu Rump MB4+, Eschalot Butter, Garden Leaves", price: "49" },
    ],
  },
  {
    title: "Sides",
    items: [
      { name: "Fries, Oregano, Feta", price: "12" },
      { name: "Heirloom Tomato, Peanut Chilli Crisp", price: "14" },
      { name: "Red Coral & Yellow Witlof Salad, White Balsamic", price: "14" },
    ],
  },
  {
    title: "Dessert",
    items: [
      { name: "Dessert of the Day", price: "14" },
      { name: "Tiramisu, Pistachio, Chocolate Shavings", price: "14" },
    ],
  },
];

// Restaurant set menus. Names from the Dec 2026 Functions Pack; dishes from "December '26 Set Menus.pdf".
// Minimums from Margie's "Summer Menu.png" (WhatsApp 2 Dec 4:34 pm, the same page as the a la carte).
export const SET_MENUS: { name: string; price: string; min: string; items: string[][]; dessert: string }[] = [
  {
    name: "The Elvina Table",
    price: "$69 pp",
    min: "Minimum 2 guests",
    items: [
      [
        "Chargrilled Roast Garlic Bread",
        "Marinated Tuscan Olives",
        "White Bean Dip, Fried Capers, Herb Oil",
        "Jersey Halloumi, Honey, Hazelnut",
      ],
      [
        "Spatchcock, Chargrilled Peach, Fennel, Mint",
        "Fries, Oregano, Feta",
        "Red Coral & Yellow Witlof Salad, White Balsamic",
      ],
    ],
    dessert: "Add Dessert of the Day for $10 each",
  },
  {
    name: "The Mediterranean Feast",
    price: "$89 pp",
    min: "Minimum 4 guests",
    items: [
      [
        "Chargrilled Roast Garlic Bread",
        "Marinated Tuscan Olives",
        "White Bean Dip, Fried Capers, Herb Oil",
        "Taramasalata, Bottarga",
      ],
      ["Jersey Halloumi, Honey, Hazelnut", "Jamon Croquettes, Piquillo Pepper Aioli"],
      [
        "250g Tajima Wagyu Rump MB4+, Eschalot Butter, Garden Leaves",
        "Market Fish, White Bean Puree, Pine Nuts, Dill",
      ],
      ["Fries, Oregano, Feta", "Heirloom Tomato, Peanut Chilli Crisp"],
    ],
    dessert: "Add Dessert of the Day for $10 each",
  },
];

export const DRINKS: MenuGroup[] = [
  {
    title: "Signature cocktails",
    items: [
      { name: "Bellini Bloom", price: "19", note: "Massenez Mango Liqueur, Strawberry & Peach Puree, Prosecco" },
      { name: "Pink Skys", price: "21", note: "Havana Club Rum 3yr Anejo, Massenez Strawberry Liqueur, Massenez Peach Liqueur, Lemon Juice" },
      { name: "Oliva Picante", price: "21", note: "Perello Olive & Jalapeño Infused Tequila, Lime Juice, Agave" },
      { name: "'Gin'ger Mule", price: "21", note: "Triple G Gin, Ginger, Amaro Montenegro, Orgeat, Lemon Juice, Mint" },
    ],
  },
  {
    title: "Spritzes",
    items: [
      { name: "Summer Thyme Spritz", price: "19", note: "Latitude 16 Gin, Limoncello, St Germain, Kaffir Lime Leaf & Thyme Syrup, Prosecco" },
      { name: "Sereta Calda", price: "19", note: "Campari, St Germain Elderflower, Lavender, Prosecco" },
      { name: "Aperitivo Spritz 0%", price: "16", note: "NOOT Aperitivo Italiano, Grapefruit Soda, Orange Bitters" },
      { name: "Limonschino Spritz 0%", price: "16", note: "NOOT Limoncello, Non Alcoholic Maraschino, Yuzu Soda" },
      { name: "Pornstar Spritz 0%", price: "16", note: "NOOT PassionStar Vodka, Vanilla, Passionfruit, Soda" },
    ],
  },
  {
    title: "Classics",
    items: [
      { name: "Margarita", price: "21" },
      { name: "Tommy's", price: "22" },
      { name: "Martinis", price: "from 21" },
      { name: "Mojito", price: "21" },
      { name: "Negroni", price: "21" },
      { name: "Old Fashioned", price: "21" },
      { name: "Amaretto Sour", price: "21" },
      { name: "Espresso Martini", price: "21" },
      { name: "Gimlet", price: "21" },
      { name: "Cosmopolitan", price: "21" },
    ],
  },
  {
    title: "Beer & cider",
    items: [
      { name: "Avalon Brewery Pacific Ale (tap)", price: "10", note: "4.5%, Avalon, NSW" },
      { name: "Avalon Brewery Japanese Lager (tap)", price: "10", note: "4.2%, Avalon, NSW" },
      { name: "Hiatus Pacific Ale 375ml", price: "10", note: "<0.5%, Northern Rivers, NSW" },
      { name: "Peroni Red 330ml", price: "11", note: "4.7%, Rome, ITA" },
      { name: "Corona Extra 330ml", price: "12", note: "4.5%, Mexico City, Mexico" },
      { name: "Bertie Apple Cider 375ml", price: "12", note: "4.6%, Port Melbourne, VIC" },
    ],
  },
  {
    title: "Non-alcoholic",
    items: [
      { name: "NOOT Ginger Mule 250ml, 0%", price: "14" },
      { name: "NOOT Watermelon Margarita 250ml, 0%", price: "14" },
      { name: "NOOT Limoncello Spritz 250ml, 0%", price: "14" },
      { name: "NOOT Negroni Spritz 250ml, 0%", price: "14" },
      { name: "Apple, Orange, Cranberry or Pineapple Juice", price: "6" },
      { name: "Coca-Cola / Coca-Cola Zero 375ml", price: "5" },
      { name: "Sprite Lemon & Lime 375ml", price: "5" },
      { name: "Capi Grapefruit Soda / Capi Ginger Ale 300ml", price: "5.5" },
      { name: "Pink Lemonade 250ml", price: "5.5" },
      { name: "Shirley Temple 250ml", price: "5.5" },
      { name: "Lemon, Lime & Bitters - Soda, Lime & Bitters 250ml", price: "6" },
    ],
  },
];

// Spirits listed compactly (name and price only).
export const SPIRITS: MenuGroup[] = [
  { title: "Aperitif", items: [{ name: "Aperol", price: "12" }, { name: "Campari", price: "12" }, { name: "St Germain", price: "12" }, { name: "Ricard", price: "14" }] },
  { title: "Gin", items: [{ name: "Triple G", price: "12" }, { name: "Hendricks", price: "17" }, { name: "Four Pillars Bloody Shiraz", price: "16" }, { name: "Manly Spirits Pink Gin", price: "14" }, { name: "Latitude 16 Botanical", price: "17" }] },
  { title: "Vodka", items: [{ name: "White Light", price: "12" }, { name: "Belvedere Pure", price: "16" }, { name: "Grey Goose", price: "19" }] },
  { title: "Tequila & mezcal", items: [{ name: "Luna Hueca Blanco", price: "13" }, { name: "Don Julio Blanco", price: "16" }, { name: "Don Julio Reposado", price: "19" }, { name: "Don Julio 1942 Anejo", price: "32" }, { name: "Metoro Mezcal", price: "14" }] },
  { title: "Rum", items: [{ name: "Havana 3 year (white)", price: "13" }, { name: "Sailor Jerry Spiced", price: "13" }, { name: "Havana 7 year (gold)", price: "15" }] },
  { title: "Bourbon & whiskey", items: [{ name: "Bulleit", price: "15" }, { name: "Bulleit Rye", price: "18" }, { name: "Jameson", price: "15" }, { name: "Lagavulin 8yr", price: "25" }, { name: "Macallan 12yr Double Cask", price: "28" }, { name: "Oban 14yr", price: "29" }, { name: "Hibiki Harmony", price: "39" }, { name: "Canadian Club 1858", price: "14" }] },
  { title: "Brandy", items: [{ name: "Hennessy VS", price: "15" }] },
  { title: "Digestif", items: [{ name: "Amaro Montenegro", price: "14" }, { name: "Baileys", price: "11" }, { name: "Kahlúa", price: "11" }, { name: "Cointreau", price: "13" }, { name: "Disaronno Amaretto", price: "12" }, { name: "Frangelico", price: "12" }, { name: "Manly Spirits Zesty Limoncello", price: "11" }] },
  { title: "Liqueur", items: [{ name: "Malibu", price: "11" }, { name: "Luxardo Maraschino", price: "14" }, { name: "Manly Spirits Mandarin Triple Sec", price: "11" }, { name: "Soho Lychee", price: "11" }, { name: "Massenez Cassis", price: "11" }, { name: "Massenez Fraise des Bois", price: "11" }, { name: "Massenez Litchi", price: "11" }, { name: "Massenez Pêche", price: "11" }, { name: "Massenez Pomme Verte", price: "11" }, { name: "Massenez Violette", price: "11" }] },
];

// Wine list, December 2026. Prices as printed: glass / carafe / bottle where offered.
export const WINES: MenuGroup[] = [
  {
    title: "Bubbles",
    items: [
      { name: "Lunar Prosecco NV (v)", note: "Tumbarumba, NSW", price: "14 / 65" },
      { name: "De Capel 'Little Dairy' Semillon / Verdelho NV", note: "Hunter Valley, NSW", price: "65" },
      { name: "Veuve Clicquot 'Yellow Label' Brut NV (v)", note: "Champagne, FRA", price: "30 / 175" },
      { name: "Ruinart Blanc de Blancs NV (v)", note: "Champagne, FRA", price: "330" },
      { name: "Dom Pérignon 2017 (v)", note: "Champagne, FRA", price: "670" },
    ],
  },
  {
    title: "White",
    items: [
      { name: "Poachers Vineyard Sauvignon Blanc 2025", note: "Canberra District, NSW", price: "68" },
      { name: "Zuani 'Sassolino' Pinot Grigio 2025 (org, v)", note: "Friuli, ITA", price: "16 / 36.5 / 70" },
      { name: "Valentine Riesling 2022", note: "Yarra Valley, VIC", price: "16 / 36.5 / 70" },
      { name: "Occhipinti 'SP68' Bianco 2024 (org, n, v)", note: "Sicily, ITA", price: "145" },
      { name: "Pascal Reverdy Sancerre 'Terre de Maimbray' 2024", note: "Sancerre, Loire Valley, FRA", price: "175" },
      { name: "M&J Becker Chardonnay 2025 (v)", note: "Hunter Valley, NSW", price: "17.5 / 40 / 85" },
      { name: "La Petite Mort Chardonnay 2024 (v)", note: "Granite Belt, QLD", price: "85" },
      { name: "Polperro Chardonnay 2024 (org, v)", note: "Mornington Peninsula, VIC", price: "139" },
    ],
  },
  {
    title: "Rosé",
    items: [
      { name: "Elle Grenache Rosé 2025 (v)", note: "Hilltops, NSW", price: "16 / 36.5 / 75" },
      { name: "MAX IGP Méditerranée Rosé 2025", note: "Provence, FRA", price: "17.5 / 40 / 85" },
      { name: "Château d'Esclans 'Whispering Angel' 2025", note: "Provence, FRA", price: "27 / 63 / 125" },
    ],
  },
  {
    title: "Orange / skin contact",
    items: [
      { name: "Momento Mori Fistful of Flowers 2025 (org, n, v)", note: "Mt Camel, VIC", price: "17 / 39 / 75" },
      { name: "COS Rami Bianco 2025 (org, v)", note: "Sicily, ITA", price: "139" },
    ],
  },
  {
    title: "Red",
    items: [
      { name: "M&J Becker Pinot Meunier 2025 'Chilled Red' (v)", note: "Tumbarumba, NSW", price: "17.5 / 40 / 75" },
      { name: "William Downie 'Cathedral' Pinot Noir 2026 (org, v)", note: "Multi-Regional, VIC", price: "17 / 39 / 80" },
      { name: "Oscar Hermann 'Spring' Pinot Noir 2024 (v)", note: "Yarra Valley, VIC", price: "82" },
      { name: "Polperro Pinot Noir 2024 (org, v)", note: "Mornington Peninsula, VIC", price: "156" },
      { name: "PYCM Monthélie 1er Cru 'Clos des Champs Fulliot' Pinot Noir 2024", note: "Burgundy, FRA", price: "420" },
      { name: "M&J Becker Syrah 2024 (v)", note: "Hunter Valley, NSW", price: "75" },
      { name: "Mallaluka Mataro / Shiraz 2022 (v)", note: "Riverland, SA / Hilltops, NSW", price: "15 / 34.5 / 65" },
      { name: "Fiore Chianti (Sangiovese) 2023 (org, v)", note: "Tuscany, ITA", price: "15 / 34.5 / 75" },
      { name: "Vanguardist Corsair 2024 (v)", note: "Riverland, SA", price: "13 / 30 / 72" },
      { name: "Ernesto Catena Vineyards 'Padrillos' Malbec 2024 (org, v)", note: "Mendoza, ARG", price: "75" },
      { name: "Small Fry 'Estate' Shiraz 2021 (org, v)", note: "Barossa Valley, SA", price: "21 / 48 / 95" },
      { name: "Château Tronquoy-Lalande 2012", note: "Saint-Estèphe, Bordeaux, FRA", price: "295" },
    ],
  },
];

// Footer wording from the a la carte menu.
export const MENU_FOOTNOTE =
  "Indoor & alfresco dining. Cool in summer, warm in winter. Please note there is a 10% service charge for groups of 8+, a 10% surcharge on Saturdays and Sundays and 15% on public holidays.";
