/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const RESTAURANT_NAME = {
  pt: "Komorebi",
  jp: "木漏れ日"
};

export const NAVIGATION = [
  { name: "Experiência", href: "#experiencia", jp: "体験" },
  { name: "Menu Omakase", href: "#menu", jp: "おまかせ" },
  { name: "O Chef", href: "#chef", jp: "シェフ" },
  { name: "Ambiente", href: "#ambiente", jp: "空間" },
  { name: "Reservas", href: "#reservas", jp: "予約" }
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Toro Nigiri",
    jp: "大トロ握り",
    description: "Atum gordo premium selecionado no mercado de Toyosu, servido com arroz koshihikari temperado com vinagre tinto envelhecido.",
    price: "R$ 85",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
    tags: ["Destaque", "Importado"]
  },
  {
    id: 2,
    name: "Uni de Hokkaido",
    jp: "北海道産ウニ",
    description: "Ouriço-do-mar fresco de Hokkaido, conhecido por sua textura cremosa e sabor adocicado inigualável.",
    price: "R$ 120",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800",
    tags: ["Sazonal", "Premium"]
  },
  {
    id: 3,
    name: "Wagyu A5 Grelhado",
    jp: "和牛A5炭火焼き",
    description: "Corte nobre de Wagyu japonês grau A5, grelhado levemente no carvão binchotan para preservar sua suculência.",
    price: "R$ 240",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800",
    tags: ["Exclusivo"]
  },
  {
    id: 4,
    name: "Sashimi Moriawase",
    jp: "刺身盛り合わせ",
    description: "Seleção diária dos melhores peixes brancos e azuis, fatiados com precisão milenar pelo nosso mestre.",
    price: "R$ 180",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
    tags: ["Clássico"]
  },
  {
    id: 5,
    name: "Hotate com Trufa",
    jp: "帆立のトリュフ添え",
    description: "Vieiras canadenses gigantes com lâminas de trufa negra fresca e flor de sal de Okinawa.",
    price: "R$ 95",
    image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&q=80&w=800",
    tags: ["Chef's Choice"]
  },
  {
    id: 6,
    name: "Anago Kabayaki",
    jp: "穴子蒲焼き",
    description: "Enguia de água salgada cozida lentamente e finalizada com molho tsume artesanal da casa.",
    price: "R$ 75",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800",
    tags: ["Tradição"]
  }
];

export const INGREDIENTS = [
  {
    name: "Atum Bluefin",
    jp: "本マグロ",
    origin: "Toyosu, Tóquio",
    description: "Importado semanalmente do maior mercado de peixes do mundo.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Wasabi Fresco",
    jp: "本わさび",
    origin: "Shizuoka",
    description: "Ralado na hora em pele de tubarão para preservar o aroma volátil.",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Arroz Koshihikari",
    jp: "コシヒカリ",
    origin: "Niigata",
    description: "O grão perfeito, cultivado com águas puras das montanhas japonesas.",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Sake Junmai Daiginjo",
    jp: "純米大吟醸",
    origin: "Kyoto",
    description: "A mais alta categoria de sake, polido a 50% para pureza extrema.",
    image: "https://images.unsplash.com/photo-1609951651556-5334e2706168?auto=format&fit=crop&q=80&w=400"
  }
];

export const EXPERIENCES = [
  {
    title: "Omakase no Balcão",
    jp: "カウンターおまかせ",
    description: "A experiência definitiva. Sente-se diante do mestre e deixe que ele conduza sua jornada através de 18 tempos.",
    icon: "UtensilsCrossed",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Sala Privativa Washitsu",
    jp: "和室個室",
    description: "Privacidade absoluta em ambiente tradicional com tatami, ideal para celebrações exclusivas e negócios.",
    icon: "DoorOpen",
    image: "https://images.unsplash.com/photo-1493932484895-752d1471dff5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Degustação de Sake",
    jp: "日本酒テイスティング",
    description: "Harmonização guiada por nosso sommelier, explorando as diferentes regiões e estilos de sakes premium.",
    icon: "GlassWater",
    image: "https://images.unsplash.com/photo-1609951651556-5334e2706168?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS = [
  {
    name: "Ricardo Almeida",
    text: "Uma experiência transcendental. O frescor dos ingredientes e a precisão do chef me transportaram diretamente para Tóquio.",
    date: "Janeiro 2024"
  },
  {
    name: "Sofia Mitsui",
    text: "O melhor Omakase que já provei fora do Japão. O respeito à tradição e o minimalismo do ambiente são impecáveis.",
    date: "Fevereiro 2024"
  },
  {
    name: "Arthur Wagner",
    text: "Atendimento excepcional e pratos que são verdadeiras obras de arte. O Wagyu A5 derrete na boca. Inesquecível.",
    date: "Dezembro 2023"
  }
];
