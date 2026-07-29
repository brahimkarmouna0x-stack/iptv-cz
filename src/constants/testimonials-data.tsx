export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
  border: string;
  time: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Jakub Novák",
    role: "Prémiový uživatel",
    content: "Opravdu skvělé! Zpočátku jsem byl k IPTV skeptický, ale funguje to perfektně. Žádná přerušení během živého fotbalu, což pro mě bylo nejdůležitější. Instalace na mém Apple TV trvala 5 minut.",
    time: "před 2 dny",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
  {
    name: "Kateřina Svobodová",
    role: "Ověřený zákazník",
    content: "Konečně poskytovatel, který nabízí všechny kanály bez sebemenšího problému. Kvalita filmů je opravdu neuvěřitelná. Vyhledávání je na mé staré Samsung TV občas trochu pomalé, ale jinak bez výhrad.",
    time: "před týdnem",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 4.5,
    border: "border-rouge-500/30",
  },
  {
    name: "Tomáš Dvořák",
    role: "Milovník sportu",
    content: "Vynikající služba. Měl jsem dotaz ohledně platby a téměř okamžitě jsem dostal odpověď přes WhatsApp. Používám to už měsíc a jsem naprosto přesvědčen. Své staré TV předplatné jsem už zrušil.",
    time: "před 3 týdny",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
  {
    name: "Petra Nováková",
    role: "Ověřený zákazník",
    content: "Můj muž sleduje fotbal a já své seriály — ideální možnost sledovat současně na dvou obrazovkách. Instalace chtěla trochu přemýšlení pro začátečníka, jako jsem já, ale návod mi hodně pomohl.",
    time: "před měsícem",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 4.5,
    border: "border-france-400/30",
  },
  {
    name: "Martin Procházka",
    role: "Prémiový předplatitel",
    content: "Nejlepší kvalita, jakou jsem zatím viděl. Vyzkoušel jsem mnoho jiných poskytovatelů, ale toto je první, který skutečně dodává stabilní 4K bez přerušení. Doporučuji všem fanouškům sportu.",
    time: "před 2 měsíci",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
    border: "border-rouge-500/30",
  },
  {
    name: "Lucie Horáková",
    role: "Ověřený zákazník",
    content: "Jaké potěšení znovu najít všechny kanály, teď když žiji v zahraničí. Funguje to perfektně na iPadu i PC. Skvělé!",
    time: "před 3 měsíci",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
    border: "border-rouge-500/35",
  },
  {
    name: "Jan Král",
    role: "Ověřený zákazník",
    content: "Zákaznická podpora je opravdu zlatá. Pozdě večer mi pomohli s instalací na mém Formuler boxu. Přepínání kanálů je bleskově rychlé, jako by šlo o běžnou kabelovou televizi.",
    time: "před 4 měsíci",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    rating: 5,
    border: "border-france-400/30",
  },
];
