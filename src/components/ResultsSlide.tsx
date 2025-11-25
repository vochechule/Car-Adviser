import { Recommendation, UserPreferences, Car } from '../types';
import { getPriceRangeDescription, getFuelTypeDescription } from '../lib/recommendation';

interface ResultsSlideProps {
  recommendation: Recommendation;
  preferences: UserPreferences;
  onRestart: () => void;
}

export function ResultsSlide({ recommendation, preferences, onRestart }: ResultsSlideProps) {
  const { reasoning, recommendedCars } = recommendation;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎉 Vaše doporučení je připraveno!
          </h1>
          <p className="text-lg text-gray-600">
            Na základě vašich odpovědí jsme vybrali nejlepších 6 aut pro vás
          </p>
        </div>

        {/* Shrnutí preferencí */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 Vaše preference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {preferences.seats && (
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                <span className="font-semibold text-gray-800">Počet míst:</span> 
                <span className="text-gray-700 ml-2">{preferences.seats}</span>
              </div>
            )}
            {preferences.priceRange && preferences.priceRange !== 'unknown' && (
              <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                <span className="font-semibold text-gray-800">Rozpočet:</span> 
                <span className="text-gray-700 ml-2">{getPriceRangeDescription(preferences.priceRange)}</span>
              </div>
            )}
            {preferences.carType && preferences.carType.length > 0 && (
              <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg">
                <span className="font-semibold text-gray-800">Typ auta:</span> 
                <span className="text-gray-700 ml-2">{preferences.carType.join(', ')}</span>
              </div>
            )}
            {preferences.fuelType && preferences.fuelType.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">
                <span className="font-semibold text-gray-800">Pohon:</span> 
                <span className="text-gray-700 ml-2">{preferences.fuelType.map(ft => getFuelTypeDescription(ft)).join(', ')}</span>
              </div>
            )}
            {preferences.usage && (
              <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-lg">
                <span className="font-semibold text-gray-800">Použití:</span> 
                <span className="text-gray-700 ml-2">{getUsageDescription(preferences.usage)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Zdůvodnění */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 Proč tato doporučení?</h2>
          <div className="space-y-3">
            {reasoning.map((reason, index) => (
              <div key={index} className="flex items-start">
                <span className="text-green-500 mr-3 mt-1">•</span>
                <p className="text-gray-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Doporučená auta */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">🏆 Doporučená auta</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {recommendedCars.map((car, index) => (
              <CarCard key={car.id} car={car} rank={index + 1} />
            ))}
          </div>
        </div>

        {/* Tlačítka */}
        <div className="text-center space-y-4">
          <button
            onClick={onRestart}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors mr-4"
          >
            🔄 Zkusit znovu
          </button>
          <div className="text-sm text-gray-500">
            <p>Chcete více informací? Navštivte autobazar nebo se poraďte s odborníkem.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CarCard({ car, rank }: { car: Car; rank: number }) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      case 4: return '🏅';
      case 5: return '⭐';
      case 6: return '✨';
      default: return `${rank}.`;
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <span className="text-xl mr-2">{getRankIcon(rank)}</span>
            <h3 className="text-lg font-bold text-gray-800">
              {car.brand} {car.model}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1 mb-2">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
              {getTypeDescription(car.type)}
            </span>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
              {car.seats} míst
            </span>
            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
              {getFuelTypeDescription(car.fuelType)}
            </span>
            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">
              {getPriceRangeDescription(car.priceRange)}
            </span>
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="font-medium text-gray-700 mb-1 text-sm">Výhody:</h4>
        <div className="flex flex-wrap gap-1">
          {car.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
              {feature}
            </span>
          ))}
          {car.features.length > 3 && (
            <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs">
              +{car.features.length - 3} další
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function getUsageDescription(usage: string): string {
  switch (usage) {
    case 'city': return 'Město';
    case 'highway': return 'Dálnice';
    case 'mixed': return 'Smíšené';
    case 'family': return 'Rodina';
    case 'business': return 'Firema';
    case 'weekend': return 'Víkendy';
    default: return usage;
  }
}

function getTypeDescription(type: string): string {
  switch (type) {
    case 'hatchback': return 'Hatchback';
    case 'sedan': return 'Sedan';
    case 'suv': return 'SUV';
    case 'wagon': return 'Kombi';
    case 'minivan': return 'Minivan';
    case 'coupe': return 'Coupé';
    case 'pickup': return 'Pickup';
    default: return type;
  }
}