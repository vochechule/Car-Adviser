import { Car } from '../types';

export const cars: Car[] = [
  // SPORTOVNÍ COUPÉ A CABRIO (2 místa)
  {
    id: 'mazda-mx5',
    brand: 'Mazda',
    model: 'MX-5',
    type: 'coupe',
    seats: 2,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'small',
    features: ['Roadster', 'Sportovní jízda', 'Zadní pohon', 'Lehký']
  },
  {
    id: 'toyota-gt86',
    brand: 'Toyota',
    model: 'GT86',
    type: 'coupe',
    seats: 2,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'small',
    features: ['Sportovní coupé', 'Zadní pohon', 'Drift friendly', 'Boxerový motor']
  },
  {
    id: 'bmw-z4',
    brand: 'BMW',
    model: 'Z4',
    type: 'coupe',
    seats: 2,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'small',
    features: ['Luxusní roadster', 'Prémiový interiér', 'Výkonný motor']
  },
  {
    id: 'audi-tt',
    brand: 'Audi',
    model: 'TT',
    type: 'coupe',
    seats: 2,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'small',
    features: ['Ikonický design', 'Quattro pohon', 'Sportovní podvozek']
  },
  {
    id: 'porsche-718',
    brand: 'Porsche',
    model: '718 Cayman',
    type: 'coupe',
    seats: 2,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'small',
    features: ['Střední motor', 'Perfektní balance', 'Sportovní legenda']
  },
  {
    id: 'mercedes-slk',
    brand: 'Mercedes-Benz',
    model: 'SLK',
    type: 'coupe',
    seats: 2,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'small',
    features: ['Skládací střecha', 'Luxusní kabrio', 'Prémiová značka']
  },
  
  // SPORTOVNÍ COUPÉ (4 místa)
  {
    id: 'bmw-2-coupe',
    brand: 'BMW',
    model: '2 Series Coupé',
    type: 'coupe',
    seats: 4,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'small',
    features: ['Kompaktní coupé', 'Zadní pohon', 'Sportovní handling']
  },
  {
    id: 'audi-a5',
    brand: 'Audi',
    model: 'A5 Coupé',
    type: 'coupe',
    seats: 4,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Elegantní design', 'Quattro pohon', 'Luxusní interiér']
  },
  {
    id: 'mercedes-c-coupe',
    brand: 'Mercedes-Benz',
    model: 'C-Class Coupé',
    type: 'coupe',
    seats: 4,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Prémiové coupé', 'Sportovní elegance', 'Nejnovší technologie']
  },
  {
    id: 'bmw-4-coupe',
    brand: 'BMW',
    model: '4 Series Coupé',
    type: 'coupe',
    seats: 4,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Gran Coupé', 'M Performance', 'Sportovní luxus']
  },

  // MALÁ AUTA - BUDGET
  {
    id: 'skoda-fabia',
    brand: 'Škoda',
    model: 'Fabia',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Úsporná', 'Spolehlivá', 'Městské parkování']
  },
  {
    id: 'hyundai-i20',
    brand: 'Hyundai',
    model: 'i20',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Moderní design', 'Dobrá výbava', 'Záruka']
  },
  {
    id: 'kia-rio',
    brand: 'Kia',
    model: 'Rio',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['7 let záruka', 'Prostorná kabina', 'Nízké náklady']
  },
  {
    id: 'volkswagen-polo',
    brand: 'Volkswagen',
    model: 'Polo',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Německá kvalita', 'Bezpečnost', 'Dobrá přeprodejnost']
  },
  {
    id: 'ford-fiesta',
    brand: 'Ford',
    model: 'Fiesta',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Sportovní jízda', 'EcoBoost motor', 'Mladistvý design']
  },
  {
    id: 'opel-corsa',
    brand: 'Opel',
    model: 'Corsa',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Městské auto', 'Úsporná', 'Snadné parkování']
  },
  {
    id: 'seat-ibiza',
    brand: 'Seat',
    model: 'Ibiza',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Španělský temperament', 'Mladistvý design', 'TSI motor']
  },
  {
    id: 'nissan-micra',
    brand: 'Nissan',
    model: 'Micra',
    type: 'hatchback',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Kompaktní', 'Jednoduché ovládání', 'Městské parkování']
  },

  // STŘEDNÍ TŘÍDA - MID
  {
    id: 'skoda-octavia',
    brand: 'Škoda',
    model: 'Octavia',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Prostorná', 'Praktická', 'Velký kufr']
  },
  {
    id: 'skoda-octavia-combi',
    brand: 'Škoda',
    model: 'Octavia Combi',
    type: 'wagon',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Největší kufr ve třídě', 'Rodinné auto', 'Praktické']
  },
  {
    id: 'volkswagen-golf',
    brand: 'Volkswagen',
    model: 'Golf',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Kvalitní zpracování', 'Sportovní jízda', 'Prestižní']
  },
  {
    id: 'volkswagen-golf-variant',
    brand: 'Volkswagen',
    model: 'Golf Variant',
    type: 'wagon',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Praktické kombi', 'Kvalitní materiály', 'Prostorný kufr']
  },
  {
    id: 'toyota-corolla',
    brand: 'Toyota',
    model: 'Corolla',
    type: 'sedan',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'medium',
    features: ['Hybrid motor', 'Spolehlivost', 'Nízká spotřeba']
  },
  {
    id: 'toyota-corolla-touring',
    brand: 'Toyota',
    model: 'Corolla Touring Sports',
    type: 'wagon',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'medium',
    features: ['Hybrid kombi', 'Praktické', 'Úsporné']
  },
  {
    id: 'hyundai-i30',
    brand: 'Hyundai',
    model: 'i30',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Moderní technologie', 'Prostorná kabina', 'Dobrá výbava']
  },
  {
    id: 'kia-ceed',
    brand: 'Kia',
    model: 'Ceed',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['7 let záruka', 'Velký prostor', 'Bohatá výbava']
  },
  {
    id: 'ford-focus',
    brand: 'Ford',
    model: 'Focus',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Sportovní podvozek', 'EcoBoost motor', 'Dynamická jízda']
  },
  {
    id: 'opel-astra',
    brand: 'Opel',
    model: 'Astra',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Německé inženýrství', 'LED světla', 'Komfortní']
  },
  {
    id: 'mazda-3',
    brand: 'Mazda',
    model: '3',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['SKYACTIV motor', 'Prémiový design', 'Sportovní handling']
  },
  {
    id: 'honda-civic',
    brand: 'Honda',
    model: 'Civic',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['VTEC motor', 'Sportovní vzhled', 'Japonská spolehlivost']
  },

  // SEDAN STŘEDNÍ TŘÍDA
  {
    id: 'skoda-superb',
    brand: 'Škoda',
    model: 'Superb',
    type: 'sedan',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Velmi prostorná', 'Komfort', 'Velký kufr']
  },
  {
    id: 'volkswagen-passat',
    brand: 'Volkswagen',
    model: 'Passat',
    type: 'sedan',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Business class', 'Kvalitní interiér', 'Komfortní jízda']
  },
  {
    id: 'hyundai-i40',
    brand: 'Hyundai',
    model: 'i40',
    type: 'sedan',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Prostorný sedan', 'Elegantní design', 'Dobrá výbava']
  },

  // MALÁ SUV
  {
    id: 'skoda-kamiq',
    brand: 'Škoda',
    model: 'Kamiq',
    type: 'suv',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Městské SUV', 'Vyšší posez', 'Praktické']
  },
  {
    id: 'hyundai-kona',
    brand: 'Hyundai',
    model: 'Kona',
    type: 'suv',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Moderní design', 'Bohatá výbava', 'Také elektro verze']
  },
  {
    id: 'kia-stonic',
    brand: 'Kia',
    model: 'Stonic',
    type: 'suv',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Crossover', 'Mladistvý design', '7 let záruka']
  },
  {
    id: 'nissan-juke',
    brand: 'Nissan',
    model: 'Juke',
    type: 'suv',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'petrol',
    size: 'small',
    features: ['Výrazný design', 'Sportovní SUV', 'Kompaktní']
  },
  {
    id: 'ford-puma',
    brand: 'Ford',
    model: 'Puma',
    type: 'suv',
    seats: 5,
    priceRange: 'budget',
    fuelType: 'hybrid',
    size: 'small',
    features: ['Mild hybrid', 'Sportovní SUV', 'EcoBoost motor']
  },
  {
    id: 'volkswagen-tcross',
    brand: 'Volkswagen',
    model: 'T-Cross',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'small',
    features: ['Německá kvalita', 'Praktické', 'Bezpečné']
  },

  // STŘEDNÍ SUV - MID/PREMIUM
  {
    id: 'skoda-karoq',
    brand: 'Škoda',
    model: 'Karoq',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Vyšší posez', 'Prostorná', 'Pohon všech kol možný']
  },
  {
    id: 'volkswagen-tiguan',
    brand: 'Volkswagen',
    model: 'Tiguan',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Bestseller SUV', 'Kvalitní zpracování', '4MOTION dostupný']
  },
  {
    id: 'hyundai-tucson',
    brand: 'Hyundai',
    model: 'Tucson',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'medium',
    features: ['Hybrid pohon', 'Futuristický design', 'Bohatá výbava']
  },
  {
    id: 'kia-sportage',
    brand: 'Kia',
    model: 'Sportage',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Moderní design', 'Prostorné', '7 let záruka']
  },
  {
    id: 'mazda-cx5',
    brand: 'Mazda',
    model: 'CX-5',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'medium',
    features: ['SKYACTIV technologie', 'Prémiový interiér', 'AWD dostupný']
  },
  {
    id: 'toyota-rav4',
    brand: 'Toyota',
    model: 'RAV4',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'medium',
    features: ['Hybrid AWD', 'Terénní schopnosti', 'Spolehlivost']
  },
  {
    id: 'honda-crv',
    brand: 'Honda',
    model: 'CR-V',
    type: 'suv',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'medium',
    features: ['Hybrid motor', 'Prostorná kabina', 'Praktické']
  },
  {
    id: 'bmw-x1',
    brand: 'BMW',
    model: 'X1',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Luxusní značka', 'Sportovní SUV', 'Kvalitní interiér']
  },
  {
    id: 'audi-q3',
    brand: 'Audi',
    model: 'Q3',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Prestižní značka', 'Moderní technologie', 'Quattro pohon']
  },
  {
    id: 'mercedes-gla',
    brand: 'Mercedes-Benz',
    model: 'GLA',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Luxusní SUV', 'Prémiové materiály', 'Nejnovší technologie']
  },
  {
    id: 'volvo-xc40',
    brand: 'Volvo',
    model: 'XC40',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Švédský design', 'Bezpečnost', 'Také elektro verze']
  },

  // VELKÁ SUV
  {
    id: 'skoda-kodiaq',
    brand: 'Škoda',
    model: 'Kodiaq',
    type: 'suv',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Rodinné SUV', 'Prostorné', '4x4 dostupný']
  },
  {
    id: 'volkswagen-tiguan-allspace',
    brand: 'Volkswagen',
    model: 'Tiguan Allspace',
    type: 'suv',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Prodloužený Tiguan', 'Rodinné auto']
  },
  {
    id: 'hyundai-santafe',
    brand: 'Hyundai',
    model: 'Santa Fe',
    type: 'suv',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Velké SUV', 'AWD standardně']
  },
  {
    id: 'kia-sorento',
    brand: 'Kia',
    model: 'Sorento',
    type: 'suv',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'hybrid',
    size: 'large',
    features: ['Hybrid motor', '7 míst', 'Luxusní výbava']
  },
  {
    id: 'mazda-cx9',
    brand: 'Mazda',
    model: 'CX-9',
    type: 'suv',
    seats: 7,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Prémiový interiér', 'Výkonný motor']
  },
  {
    id: 'bmw-x3',
    brand: 'BMW',
    model: 'X3',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Sportovní SUV', 'Luxusní značka', 'xDrive pohon']
  },
  {
    id: 'audi-q5',
    brand: 'Audi',
    model: 'Q5',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Prémiové SUV', 'Quattro pohon', 'Virtuální kokpit']
  },
  {
    id: 'mercedes-glc',
    brand: 'Mercedes-Benz',
    model: 'GLC',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Luxusní SUV', 'MBUX systém', '4MATIC pohon']
  },
  {
    id: 'volvo-xc60',
    brand: 'Volvo',
    model: 'XC60',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'hybrid',
    size: 'large',
    features: ['Nejbezpečnější SUV', 'Hybrid motor', 'Skandinávský luxus']
  },

  // RODINNÉ VOZY A MINIBUSY
  {
    id: 'volkswagen-touran',
    brand: 'Volkswagen',
    model: 'Touran',
    type: 'minivan',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Rodinné auto', 'Flexibilní uspořádání']
  },
  {
    id: 'seat-alhambra',
    brand: 'Seat',
    model: 'Alhambra',
    type: 'minivan',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Prostorné', 'Posuovací dveře']
  },
  {
    id: 'ford-smax',
    brand: 'Ford',
    model: 'S-Max',
    type: 'minivan',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Sportovní minivan', '7 míst', 'Dynamická jízda']
  },
  {
    id: 'volkswagen-sharan',
    brand: 'Volkswagen',
    model: 'Sharan',
    type: 'minivan',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Velký minivan', '7 míst', 'Maximální prostor']
  },
  {
    id: 'ford-galaxy',
    brand: 'Ford',
    model: 'Galaxy',
    type: 'minivan',
    seats: 7,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['7 míst', 'Rodinný van', 'Pohodlné cestování']
  },

  // PRÉMIOVÉ SEDANY
  {
    id: 'bmw-3-series',
    brand: 'BMW',
    model: '3 Series',
    type: 'sedan',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Sportovní sedan', 'Zadní pohon', 'Luxusní značka']
  },
  {
    id: 'audi-a4',
    brand: 'Audi',
    model: 'A4',
    type: 'sedan',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Business sedan', 'Quattro pohon', 'Virtuální kokpit']
  },
  {
    id: 'mercedes-cclass',
    brand: 'Mercedes-Benz',
    model: 'C-Class',
    type: 'sedan',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Luxusní sedan', 'Nejnovší technologie', 'Prémiové materiály']
  },
  {
    id: 'volvo-s60',
    brand: 'Volvo',
    model: 'S60',
    type: 'sedan',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Bezpečný sedan', 'Skandinávský design', 'AWD dostupný']
  },
  
  // LUXUSNÍ SEDANY
  {
    id: 'bmw-5-series',
    brand: 'BMW',
    model: '5 Series',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Luxusní sedan', 'Sportovní jízda', 'Prémiové materiály']
  },
  {
    id: 'audi-a6',
    brand: 'Audi',
    model: 'A6',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Business class', 'Nejvyšší kvalita', 'Pokročilé technologie']
  },
  {
    id: 'mercedes-eclass',
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Executive sedan', 'Autopilot funkce', 'Nejluxusnější interiér']
  },
  {
    id: 'volvo-s90',
    brand: 'Volvo',
    model: 'S90',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Luxusní sedan', 'Nejbezpečnější', 'Skandinávský luxus']
  },
  {
    id: 'bmw-7-series',
    brand: 'BMW',
    model: '7 Series',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Vlajková loď BMW', 'Chauffeur sedan', 'Nejvyšší luxus']
  },
  {
    id: 'audi-a8',
    brand: 'Audi',
    model: 'A8',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Flagship Audi', 'Level 3 autonomie', 'Quattro pohon']
  },
  {
    id: 'mercedes-sclass',
    brand: 'Mercedes-Benz',
    model: 'S-Class',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Královna sedanů', 'Nejnovější technologie', 'Maximální luxus']
  },

  // ELEKTROMOBILY
  {
    id: 'skoda-enyaq',
    brand: 'Škoda',
    model: 'Enyaq iV',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'large',
    features: ['Elektrický pohon', 'Moderní technologie', 'Ekologický']
  },
  {
    id: 'volkswagen-id3',
    brand: 'Volkswagen',
    model: 'ID.3',
    type: 'hatchback',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'electric',
    size: 'medium',
    features: ['Čistě elektrické', 'Rychlé nabíjení', 'Moderní interiér']
  },
  {
    id: 'volkswagen-id4',
    brand: 'Volkswagen',
    model: 'ID.4',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'medium',
    features: ['Elektrické SUV', 'Rychlé nabíjení', 'Tichý chod']
  },
  {
    id: 'hyundai-ioniq5',
    brand: 'Hyundai',
    model: 'IONIQ 5',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'large',
    features: ['800V architektura', 'Ultra rychlé nabíjení', 'Futuristický design']
  },
  {
    id: 'kia-ev6',
    brand: 'Kia',
    model: 'EV6',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'large',
    features: ['Sportovní elektromobil', 'Rychlé nabíjení', 'GT verze']
  },
  {
    id: 'tesla-model3',
    brand: 'Tesla',
    model: 'Model 3',
    type: 'sedan',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'medium',
    features: ['Autopilot', 'Over-the-air updates', 'Supercharger síť']
  },
  {
    id: 'tesla-modely',
    brand: 'Tesla',
    model: 'Model Y',
    type: 'suv',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'electric',
    size: 'medium',
    features: ['Elektrické SUV', 'Autopilot', '7 míst možné']
  },
  {
    id: 'bmw-i4',
    brand: 'BMW',
    model: 'i4',
    type: 'sedan',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'electric',
    size: 'medium',
    features: ['Elektrický Gran Coupé', 'Sportovní jízda', 'Prémiová značka']
  },
  {
    id: 'audi-etron',
    brand: 'Audi',
    model: 'e-tron',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'electric',
    size: 'large',
    features: ['Luxusní elektro SUV', 'Quattro elektro', 'Virtuální zrcátka']
  },
  {
    id: 'mercedes-eqc',
    brand: 'Mercedes-Benz',
    model: 'EQC',
    type: 'suv',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'electric',
    size: 'large',
    features: ['Luxusní elektro SUV', 'MBUX systém', 'Prémiové materiály']
  },

  // KOMBI/WAGON
  {
    id: 'volkswagen-passat-variant',
    brand: 'Volkswagen',
    model: 'Passat Variant',
    type: 'wagon',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Velký kufr', 'Business kombi', 'Komfortní jízda']
  },
  {
    id: 'skoda-superb-combi',
    brand: 'Škoda',
    model: 'Superb Combi',
    type: 'wagon',
    seats: 5,
    priceRange: 'mid',
    fuelType: 'petrol',
    size: 'large',
    features: ['Největší kufr ve třídě', 'Praktické kombi', 'Rodinné auto']
  },
  {
    id: 'bmw-3-touring',
    brand: 'BMW',
    model: '3 Series Touring',
    type: 'wagon',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Sportovní kombi', 'Praktické', 'Prémiová značka']
  },
  {
    id: 'audi-a4-avant',
    brand: 'Audi',
    model: 'A4 Avant',
    type: 'wagon',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Elegantní kombi', 'Quattro pohon', 'Prostorné']
  },
  {
    id: 'mercedes-c-estate',
    brand: 'Mercedes-Benz',
    model: 'C-Class Estate',
    type: 'wagon',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Luxusní kombi', 'Praktické', 'Prémiové materiály']
  },
  {
    id: 'volvo-v60',
    brand: 'Volvo',
    model: 'V60',
    type: 'wagon',
    seats: 5,
    priceRange: 'premium',
    fuelType: 'petrol',
    size: 'medium',
    features: ['Bezpečné kombi', 'Skandinávský design', 'Také hybrid']
  },
  {
    id: 'volvo-v90',
    brand: 'Volvo',
    model: 'V90',
    type: 'wagon',
    seats: 5,
    priceRange: 'luxury',
    fuelType: 'petrol',
    size: 'large',
    features: ['Luxusní kombi', 'Nejbezpečnější', 'AWD dostupný']
  }
];