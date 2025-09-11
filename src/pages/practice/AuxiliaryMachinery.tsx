import { useState, useMemo } from 'react';
import { auxiliaryMachineryQuestions, Question } from '@/data/auxiliaryMachineryQuestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, RotateCw, Target } from 'lucide-react';

const AuxiliaryMachineryPage = () => {
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const score = useMemo(() => {
    return auxiliaryMachineryQuestions.reduce((acc, question) => {
      if (userAnswers[question.id] === question.correct) {
        return acc + 1;
      }
      return acc;
    }, 0);
  }, [userAnswers]);

  const answeredCount = Object.keys(userAnswers).length;
  const totalQuestions = auxiliaryMachineryQuestions.length;
  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const handleSelectAnswer = (questionId: number, selectedOption: number) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: selectedOption }));
    if (Object.keys(userAnswers).length + 1 === totalQuestions) {
        setTimeout(() => setShowResults(true), 1000);
    }
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const results = useMemo(() => {
    if (!showResults || totalQuestions === 0) return null;
    const correctCount = score;
    const incorrectCount = totalQuestions - correctCount;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    return { correctCount, incorrectCount, percentage };
  }, [showResults, score, totalQuestions]);

  if (totalQuestions === 0) {
    return (
      <div className="max-w-6xl mx-auto text-center py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Latihan 3 - Auxiliary Machinery</h2>
        <p className="text-gray-600">Soal latihan untuk materi ini belum tersedia. Silakan tambahkan soal-soal terlebih dahulu.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="mb-6 shadow-lg border-b-4 border-blue-600">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-3xl font-bold text-gray-800">⚙️ Latihan 3 - Auxiliary Machinery</CardTitle>
              <p className="text-gray-600 mt-2">ATT IV - Function 1 - Operate main and auxiliary machinery (MESIN BANTU)</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{score}/{totalQuestions}</div>
              <div className="text-sm text-gray-500">Skor Anda</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="mb-6 shadow-md">
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-500">{answeredCount} dari {totalQuestions} soal</span>
          </div>
          <Progress value={progress} className="w-full" />
        </CardContent>
      </Card>

      <div className="space-y-6">
        {auxiliaryMachineryQuestions.map((q) => (
          <Card key={q.id} className="shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">{q.id}</div>
                <h3 className="text-lg font-semibold text-gray-800 leading-relaxed">{q.question}</h3>
              </div>
              <div className="grid gap-3 ml-12">
                {q.options.map((option, index) => {
                  const isSelected = userAnswers[q.id] === index;
                  const isCorrect = q.correct === index;
                  const isAnswered = userAnswers[q.id] !== undefined;

                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className={cn(
                        "text-left justify-start h-auto whitespace-normal py-3",
                        isAnswered && isCorrect && "bg-green-100 border-green-400 text-green-900 hover:bg-green-200",
                        isAnswered && isSelected && !isCorrect && "bg-red-100 border-red-400 text-red-900 hover:bg-red-200",
                        isAnswered && !isSelected && !isCorrect && "bg-gray-50 text-gray-500"
                      )}
                      onClick={() => !isAnswered && handleSelectAnswer(q.id, index)}
                      disabled={isAnswered}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(97 + index)}.</span>
                      <span>{option}</span>
                    </Button>
                  );
                })}
              </div>
              {userAnswers[q.id] !== undefined && (
                <div className={cn(
                  "mt-6 p-4 rounded-lg border-l-4 flex items-start gap-3",
                  userAnswers[q.id] === q.correct ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500"
                )}>
                  {userAnswers[q.id] === q.correct ? 
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" /> : 
                    <XCircle className="w-6 h-6 text-red-600 mt-1" />
                  }
                  <div>
                    <p className={cn(
                      "font-semibold mb-1",
                      userAnswers[q.id] === q.correct ? "text-green-800" : "text-red-800"
                    )}>
                      {userAnswers[q.id] === q.correct ? "Jawaban Benar!" : "Jawaban Salah!"}
                    </p>
                    <p className="text-gray-700 leading-relaxed">{q.analysis}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {showResults && results && (
        <Card className="mt-8 shadow-xl">
          <CardContent className="p-8 text-center">
            <Target className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Latihan Selesai!</h2>
            <div className="text-5xl font-bold text-blue-600 mb-2">{results.correctCount}/{totalQuestions}</div>
            <div className="text-xl text-gray-600 mb-6">{results.percentage}%</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto mb-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{results.correctCount}</div>
                <div className="text-green-700">Benar</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{results.incorrectCount}</div>
                <div className="text-red-700">Salah</div>
              </div>
            </div>
            <Button onClick={handleResetQuiz} size="lg">
              <RotateCw className="w-4 h-4 mr-2" /> Ulangi Latihan
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AuxiliaryMachineryPage;