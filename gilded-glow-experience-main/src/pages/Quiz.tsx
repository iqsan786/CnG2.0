import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import { products } from '@/contexts/StoreContext';

interface QuizQuestion {
  id: number;
  question: string;
  options: { value: string; label: string }[];
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Who is this gift for?',
    options: [
      { value: 'partner', label: 'My Partner' },
      { value: 'friend', label: 'A Friend' },
      { value: 'family', label: 'Family Member' },
      { value: 'self', label: 'Myself' },
    ],
  },
  {
    id: 2,
    question: 'What mood do you want to express?',
    options: [
      { value: 'romantic', label: 'Romantic & Loving' },
      { value: 'happy', label: 'Joyful & Celebratory' },
      { value: 'calm', label: 'Calm & Peaceful' },
      { value: 'bold', label: 'Bold & Passionate' },
    ],
  },
  {
    id: 3,
    question: 'When will the candle be used?',
    options: [
      { value: 'evening', label: 'Cozy Evenings' },
      { value: 'meditation', label: 'Meditation & Relaxation' },
      { value: 'celebration', label: 'Special Celebrations' },
      { value: 'everyday', label: 'Everyday Moments' },
    ],
  },
  {
    id: 4,
    question: 'Preferred fragrance family?',
    options: [
      { value: 'floral', label: 'Floral & Sweet' },
      { value: 'woody', label: 'Woody & Earthy' },
      { value: 'fresh', label: 'Fresh & Citrus' },
      { value: 'spicy', label: 'Spicy & Warm' },
    ],
  },
  {
    id: 5,
    question: 'What is the occasion?',
    options: [
      { value: 'anniversary', label: 'Anniversary' },
      { value: 'birthday', label: 'Birthday' },
      { value: 'justbecause', label: 'Just Because' },
      { value: 'housewarming', label: 'Housewarming' },
    ],
  },
];

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Navigate to results
      navigate('/quiz-result', { state: { answers } });
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="h-1 bg-charcoal-medium rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-center text-foreground/40 text-sm mt-4 font-light tracking-wide">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="luxury-card p-12"
            >
              <h2 className="text-2xl md:text-3xl font-light tracking-[0.1em] text-primary text-center mb-12">
                {quizQuestions[currentQuestion].question}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quizQuestions[currentQuestion].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`p-6 border rounded-sm text-left transition-all duration-500 ${
                      answers[currentQuestion] === option.value
                        ? 'border-primary bg-primary/10 shadow-[0_0_20px_hsl(43_45%_59%_/_0.2)]'
                        : 'border-primary/20 hover:border-primary/50'
                    }`}
                  >
                    <p className="text-foreground/80 font-light tracking-wide">
                      {option.label}
                    </p>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-12">
                <Button
                  variant="ghost"
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                  className="text-foreground/60"
                >
                  <ChevronLeft size={18} />
                  Back
                </Button>
                <Button
                  variant="luxury"
                  onClick={nextQuestion}
                  disabled={!answers[currentQuestion]}
                >
                  {currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next'}
                  <ChevronRight size={18} />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
