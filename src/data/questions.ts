import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 'seats',
    title: 'Kolik by mělo vaše auto mít míst k sezení?',
    type: 'single',
    answers: [
      { id: '2', label: '2 místa', value: '2' },
      { id: '4-5', label: '4-5 míst', value: '4-5' },
      { id: '6-7', label: '6-7 míst', value: '6-7' },
      { id: '7+', label: '7+ míst', value: '7+' },
      { id: 'unknown', label: 'Nevím', value: 'unknown' }
    ]
  },
  {
    id: 'carType',
    title: 'Jaký typ auta preferujete? (můžete vybrat více)',
    type: 'multiple',
    answers: [
      { id: 'hatchback', label: 'Hatchback (malé až střední auto)', value: 'hatchback' },
      { id: 'sedan', label: 'Sedan (klasický tvar s oddělitým kufrem)', value: 'sedan' },
      { id: 'suv', label: 'SUV (vyšší auto s větším prostorem)', value: 'suv' },
      { id: 'wagon', label: 'Kombi (prodloužená zadní část)', value: 'wagon' },
      { id: 'minivan', label: 'Minivan (rodinné auto s více místy)', value: 'minivan' },
      { id: 'coupe', label: 'Coupé (sportovní dvoudveřové)', value: 'coupe' },
      { id: 'unknown', label: 'Nevím/je mi to jedno', value: 'unknown' }
    ]
  },
  {
    id: 'priceRange',
    title: 'Jaký je váš rozpočet?',
    type: 'single',
    answers: [
      { id: 'budget', label: 'Do 500 000 Kč (nové) / do 300 000 Kč (použité)', value: 'budget' },
      { id: 'mid', label: '500 000 - 1 000 000 Kč (nové) / 300 000 - 700 000 Kč (použité)', value: 'mid' },
      { id: 'premium', label: '1 000 000 - 2 000 000 Kč (nové) / 700 000 - 1 500 000 Kč (použité)', value: 'premium' },
      { id: 'luxury', label: 'Nad 2 000 000 Kč (nové) / nad 1 500 000 Kč (použité)', value: 'luxury' },
      { id: 'unknown', label: 'Nevím/nechci specifikovat', value: 'unknown' }
    ]
  },
  {
    id: 'fuelType',
    title: 'Jaký typ pohonu preferujete? (můžete vybrat více)',
    type: 'multiple',
    answers: [
      { id: 'petrol', label: 'Benzín (klasický motor)', value: 'petrol' },
      { id: 'diesel', label: 'Diesel (úsporný pro dlouhé trasy)', value: 'diesel' },
      { id: 'hybrid', label: 'Hybrid (kombinace benzín + elektro)', value: 'hybrid' },
      { id: 'electric', label: 'Plně elektrické (ekologické, tiché)', value: 'electric' },
      { id: 'unknown', label: 'Nevím/je mi to jedno', value: 'unknown' }
    ]
  },
  {
    id: 'usage',
    title: 'K čemu budete auto primárně používat?',
    type: 'single',
    answers: [
      { id: 'city', label: 'Hlavně po městě (kratší trasy, parkování)', value: 'city' },
      { id: 'highway', label: 'Často na dálnici (dlouhé trasy)', value: 'highway' },
      { id: 'mixed', label: 'Kombinovaně město i dálnice', value: 'mixed' },
      { id: 'family', label: 'Rodinné výlety a transport dětí', value: 'family' },
      { id: 'business', label: 'Firemní a reprezentativní účely', value: 'business' },
      { id: 'weekend', label: 'Jen občas o víkendu', value: 'weekend' }
    ]
  },
  {
    id: 'experience',
    title: 'Jak dlouho řídíte?',
    type: 'single',
    answers: [
      { id: 'beginner', label: 'Začátečník (do 2 let)', value: 'beginner' },
      { id: 'intermediate', label: 'Zkušený (2-10 let)', value: 'intermediate' },
      { id: 'experienced', label: 'Velmi zkušený (více než 10 let)', value: 'experienced' }
    ]
  }
];