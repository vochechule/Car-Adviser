import { UserPreferences, Recommendation, Car, PriceRange, FuelType } from '../types';
import { cars } from '../data/cars';

export function generateRecommendation(preferences: UserPreferences): Recommendation {
  const scoredCars = cars.map(car => ({
    car,
    score: calculateScore(car, preferences)
  }));

  // Seřadí auta podle skóre
  scoredCars.sort((a, b) => b.score - a.score);

  // Vezme top 6 aut
  const recommendedCars = scoredCars.slice(0, 6).map(item => item.car);
  
  // Vygeneruje zdůvodnění
  const reasoning = generateReasoning(preferences, recommendedCars[0]);
  
  return {
    score: scoredCars[0]?.score || 0,
    reasoning,
    recommendedCars
  };
}

function calculateScore(car: Car, preferences: UserPreferences): number {
  let score = 0;
  const maxScore = 100;

  // Skóre podle počtu míst (25 bodů)
  if (preferences.seats) {
    if (preferences.seats === '2' && car.seats <= 2) score += 25;
    else if (preferences.seats === '4-5' && car.seats >= 4 && car.seats <= 5) score += 25;
    else if (preferences.seats === '6-7' && car.seats >= 6 && car.seats <= 7) score += 25;
    else if (preferences.seats === '7+' && car.seats >= 7) score += 25;
    else if (preferences.seats === 'unknown') score += 15; // Neutrální skóre
    else {
      // Menší penalizace pro blízké hodnoty
      if (preferences.seats === '2' && car.seats === 4) score += 10; // Malé coupé s 4 místy
      else if (preferences.seats === '4-5' && car.seats === 2) score += 8;  // Sportovní auto místo praktického
      else if (preferences.seats === '4-5' && car.seats >= 6) score += 8;   // Větší auto než potřeba
      else score += 3; // Malé skóre pokud vůbec nesedí
    }
  }

  // Skóre podle typu auta (20 bodů)
  if (preferences.carType && preferences.carType.length > 0) {
    if (preferences.carType.includes(car.type)) score += 20;
    else score += 5;
  }

  // Skóre podle cenové kategorie (20 bodů)
  if (preferences.priceRange && preferences.priceRange !== 'unknown') {
    if (car.priceRange === preferences.priceRange) score += 20;
    else {
      // Částečné skóre pro sousední kategorie
      const priceOrder = ['budget', 'mid', 'premium', 'luxury'];
      const userIndex = priceOrder.indexOf(preferences.priceRange);
      const carIndex = priceOrder.indexOf(car.priceRange);
      const difference = Math.abs(userIndex - carIndex);
      if (difference === 1) score += 10;
      else if (difference === 2) score += 5;
    }
  }

  // Skóre podle typu paliva (15 bodů)
  if (preferences.fuelType && preferences.fuelType.length > 0) {
    if (preferences.fuelType.includes(car.fuelType)) score += 15;
    else score += 3;
  }

  // Skóre podle velikosti (10 bodů)
  if (preferences.size && preferences.size.length > 0) {
    if (preferences.size.includes(car.size)) score += 10;
    else score += 2;
  }

  // Bonus skóre podle použití (10 bodů)
  if (preferences.usage) {
    score += getUsageScore(car, preferences.usage);
  }

  return Math.min(score, maxScore);
}

function getUsageScore(car: Car, usage: string): number {
  switch (usage) {
    case 'city':
      if (car.size === 'small') return 10;
      if (car.size === 'medium') return 7;
      return 3;
    
    case 'highway':
      if (car.size === 'large') return 10;
      if (car.size === 'medium') return 8;
      return 5;
    
    case 'family':
      if (car.seats >= 6) return 10;
      if (car.type === 'minivan' || car.type === 'suv') return 8;
      return 4;
    
    case 'business':
      if (car.priceRange === 'premium' || car.priceRange === 'luxury') return 10;
      if (car.type === 'sedan') return 8;
      return 5;
    
    case 'weekend':
      return 7; // Neutrální
    
    case 'mixed':
      if (car.size === 'medium') return 10;
      return 6;
    
    default:
      return 5;
  }
}

function generateReasoning(preferences: UserPreferences, topCar: Car): string[] {
  const reasoning: string[] = [];

  // Základní doporučení podle kategorie
  if (preferences.seats === '2' || (preferences.carType?.includes('coupe'))) {
    reasoning.push('Pro sportovní jízdu a dvě místa je ideální coupé nebo roadster s důrazem na dynamiku.');
  } else if (preferences.usage === 'city') {
    reasoning.push('Pro městskou jízdu je ideální kompaktnější auto, které se snadno parkuje.');
  } else if (preferences.usage === 'family') {
    reasoning.push('Pro rodinné použití doporučujeme prostorné auto s dostatkem míst a bezpečnostních prvků.');
  } else if (preferences.usage === 'business') {
    reasoning.push('Pro firemní účely je vhodné reprezentativní auto s kvalitním interiérem.');
  } else if (preferences.usage === 'highway') {
    reasoning.push('Pro dálniční jízdu je důležitý komfort a stabilita při vyšších rychlostech.');
  }

  // Doporučení podle typu paliva
  if (preferences.fuelType?.includes('electric')) {
    reasoning.push('Elektrický pohon je ekologický, tichý a má nízké provozní náklady.');
  } else if (preferences.fuelType?.includes('hybrid')) {
    reasoning.push('Hybrid kombinuje výhody klasického motoru s elektrickou pomocí pro úsporu paliva.');
  } else if (preferences.fuelType?.includes('diesel')) {
    reasoning.push('Diesel je úsporný zejména při častých dlouhých trasách.');
  }

  // Specifické doporučení pro typ auta
  if (preferences.carType?.includes('coupe')) {
    reasoning.push('Coupé nabízí sportovní vzhled a dynamickou jízdu s důrazem na styl.');
  } else if (preferences.carType?.includes('suv')) {
    reasoning.push('SUV poskytuje vyšší pozici řidiče, více prostoru a často pohon všech kol.');
  }

  // Specifické doporučení pro top auto
  if (topCar) {
    if (topCar.brand === 'Škoda') {
      reasoning.push('Škoda nabízí skvělý poměr ceny a výkonu s dobrou dostupností servisu v ČR.');
    } else if (topCar.brand === 'BMW' || topCar.brand === 'Audi') {
      reasoning.push('Prémiové německé značky zaručují vysokou kvalitu a prestižní image.');
    } else if (topCar.brand === 'Toyota') {
      reasoning.push('Toyota je známá svou spolehlivostí a dlouhodobě nízkými náklady na provoz.');
    } else if (topCar.brand === 'Mazda' && topCar.type === 'coupe') {
      reasoning.push('Mazda je proslulá výrobou sportovních aut s důrazem na radost z jízdy.');
    } else if (topCar.brand === 'Porsche') {
      reasoning.push('Porsche je synonymem pro sportovní jízdu a technologickou dokonalost.');
    } else if (topCar.brand === 'Tesla') {
      reasoning.push('Tesla je průkopníkem elektromobility s nejnovějšími technologiemi.');
    }
  }

  return reasoning;
}

export function getPriceRangeDescription(range: PriceRange): string {
  switch (range) {
    case 'budget':
      return 'Do 500 000 Kč';
    case 'mid':
      return '500 000 - 1 000 000 Kč';
    case 'premium':
      return '1 000 000 - 2 000 000 Kč';
    case 'luxury':
      return 'Nad 2 000 000 Kč';
    default:
      return 'Neurčeno';
  }
}

export function getFuelTypeDescription(fuel: FuelType): string {
  switch (fuel) {
    case 'petrol':
      return 'Benzín';
    case 'diesel':
      return 'Diesel';
    case 'hybrid':
      return 'Hybrid';
    case 'electric':
      return 'Elektrický';
    default:
      return 'Neurčeno';
  }
}