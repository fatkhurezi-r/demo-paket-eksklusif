export interface Villa {
  id: string;
  name: string;
  type: string;
  rentTypes: string[];
  location: string;
  price: string;
  priceNumeric: number;
  image: string;
  images: string[];
  beds: number;
  baths: number;
  sqft: number;
  description: string;
  descriptionEn: string;
}

export const villasData: Villa[] = [
  {
    id: "v-001",
    name: "The Royal Serenity",
    type: "Villa",
    rentTypes: ["Harian", "Bulanan"],
    location: "Ubud, Bali",
    price: "Rp 15.000.000",
    priceNumeric: 15000000,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 4,
    baths: 4,
    sqft: 850,
    description: "Tersembunyi di rimbunnya hutan Ubud, villa ini menawarkan kedamaian mutlak dengan desain tradisional Bali yang dipadukan sentuhan modern kontemporer.",
    descriptionEn: "Hidden in the lush forests of Ubud, this villa offers absolute peace with traditional Balinese design blended with modern contemporary touches."
  },
  {
    id: "h-001",
    name: "Grand Ritz Hotel",
    type: "Hotel",
    rentTypes: ["Harian"],
    location: "Jakarta Pusat",
    price: "Rp 3.500.000",
    priceNumeric: 3500000,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 1,
    baths: 1,
    sqft: 45,
    description: "Hotel mewah bintang 5 di jantung ibu kota dengan akses langsung ke pusat perbelanjaan eksklusif.",
    descriptionEn: "Luxury 5-star hotel in the heart of the capital city with direct access to exclusive shopping centers."
  },
  {
    id: "a-001",
    name: "Skyview Residence",
    type: "Apartemen",
    rentTypes: ["Harian", "Bulanan"],
    location: "Kuningan, Jakarta",
    price: "Rp 1.200.000",
    priceNumeric: 1200000,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 2,
    baths: 1,
    sqft: 75,
    description: "Apartemen mewah di lantai 40 dengan pemandangan cakrawala kota Jakarta yang menakjubkan. Dekat dengan CBD.",
    descriptionEn: "Luxury apartment on the 40th floor with stunning views of the Jakarta city skyline. Close to the CBD."
  },
  {
    id: "v-002",
    name: "Oceanic Bliss Estate",
    type: "Villa",
    rentTypes: ["Bulanan"],
    location: "Uluwatu, Bali",
    price: "Rp 25.000.000",
    priceNumeric: 25000000,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 6,
    baths: 7,
    sqft: 1200,
    description: "Terletak di tebing dramatis Uluwatu, Oceanic Bliss Estate menawarkan pemandangan Samudra Hindia yang tak tertandingi.",
    descriptionEn: "Perched on the dramatic cliffs of Uluwatu, Oceanic Bliss Estate offers unparalleled views of the Indian Ocean."
  },
  {
    id: "r-001",
    name: "Nusa Dua Resort & Spa",
    type: "Resort",
    rentTypes: ["Harian"],
    location: "Nusa Dua, Bali",
    price: "Rp 5.500.000",
    priceNumeric: 5500000,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 1,
    baths: 1,
    sqft: 60,
    description: "Kawasan resort eksklusif dengan kolam renang laguna terbesar di Bali dan akses pantai privat.",
    descriptionEn: "Exclusive resort area with the largest lagoon swimming pool in Bali and private beach access."
  },
  {
    id: "h-002",
    name: "The Malioboro Suites",
    type: "Hotel",
    rentTypes: ["Harian"],
    location: "Yogyakarta",
    price: "Rp 1.800.000",
    priceNumeric: 1800000,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    beds: 1,
    baths: 1,
    sqft: 35,
    description: "Pengalaman menginap mewah dengan perpaduan arsitektur Jawa klasik tepat di jalan Malioboro.",
    descriptionEn: "Luxury staying experience with a blend of classic Javanese architecture right on Malioboro street."
  }
];
