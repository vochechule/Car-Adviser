import { Question, QuestionAnswer } from '../types';

interface QuestionSlideProps {
  question: Question;
  answer: string | string[] | undefined;
  onAnswer: (answer: string | string[]) => void;
  onNext: () => void;
  onPrev: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  isLast: boolean;
}

export function QuestionSlide({ 
  question, 
  answer, 
  onAnswer, 
  onNext, 
  onPrev, 
  canGoNext, 
  canGoPrev, 
  isLast 
}: QuestionSlideProps) {
  
  const handleSingleAnswer = (selectedAnswer: QuestionAnswer) => {
    onAnswer(selectedAnswer.value);
  };

  const handleMultipleAnswer = (selectedAnswer: QuestionAnswer) => {
    const currentAnswers = Array.isArray(answer) ? answer : [];
    
    if (currentAnswers.includes(selectedAnswer.value)) {
      // Odstranit odpověď
      const newAnswers = currentAnswers.filter(a => a !== selectedAnswer.value);
      onAnswer(newAnswers);
    } else {
      // Přidat odpověď
      onAnswer([...currentAnswers, selectedAnswer.value]);
    }
  };

  const isSelected = (answerValue: string) => {
    if (question.type === 'single') {
      return answer === answerValue;
    } else {
      return Array.isArray(answer) && answer.includes(answerValue);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mx-auto max-w-2xl">
      {/* Otázka */}
      <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
        {question.title}
      </h2>

      {/* Odpovědi */}
      <div className="space-y-4 mb-8">
        {question.answers.map((ans) => (
          <button
            key={ans.id}
            onClick={() => 
              question.type === 'single' 
                ? handleSingleAnswer(ans)
                : handleMultipleAnswer(ans)
            }
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
              isSelected(ans.value)
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            }`}
          >
            <div className="flex items-center">
              <div className={`w-5 h-5 rounded mr-3 flex-shrink-0 ${
                question.type === 'single' ? 'rounded-full' : 'rounded-sm'
              } border-2 ${
                isSelected(ans.value)
                  ? 'border-blue-500 bg-blue-500'
                  : 'border-gray-300'
              }`}>
                {isSelected(ans.value) && (
                  <div className={`w-full h-full flex items-center justify-center text-white text-xs ${
                    question.type === 'single' ? 'rounded-full' : 'rounded-sm'
                  }`}>
                    ✓
                  </div>
                )}
              </div>
              <span className="font-medium">{ans.label}</span>
            </div>
          </button>
        ))}
      </div>

      {question.type === 'multiple' && (
        <p className="text-sm text-gray-500 text-center mb-6">
          Můžete vybrat více možností
        </p>
      )}

      {/* Navigace */}
      <div className="flex justify-between">
        <button
          onClick={onPrev}
          disabled={!canGoPrev}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            canGoPrev
              ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          ← Předchozí
        </button>

        <button
          onClick={onNext}
          disabled={!canGoNext}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            canGoNext
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isLast ? 'Zobrazit výsledky' : 'Další'} →
        </button>
      </div>
    </div>
  );
}