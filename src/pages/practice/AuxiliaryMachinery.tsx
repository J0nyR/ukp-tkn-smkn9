import { useState, useMemo, useEffect } from 'react';
import { auxiliaryMachineryQuestions, Question } from '@/data/auxiliaryMachineryQuestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, RotateCw, Target, Search } from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { Badge } from '@/components/ui/badge'; // Menambahkan impor Badge

const topicNames: { [key: string]: string } = {
  'all': 'Semua',
  'dc-motor': 'Motor & Generator DC',
  'diesel': 'Motor Diesel',
  'boiler': 'Ketel Uap',
  'turbine': 'Turbin Uap',
};

const AuxiliaryMachineryPage = () => {
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>(auxiliaryMachineryQuestions);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllMode, setShowAllMode] = useState(false);

  const totalQuestions = auxiliaryMachineryQuestions.length;

  useEffect(() => {
    let tempQuestions = [...auxiliaryMachineryQuestions];

    if (currentFilter !== 'all') {
      tempQuestions = tempQuestions.filter(q => q.topic === currentFilter);
    }

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      tempQuestions = tempQuestions.filter(q =>
        q.question.toLowerCase().includes(lowerCaseSearchTerm) ||
        q.options.some(option => option.toLowerCase().includes(lowerCaseSearchTerm)) ||
        q.explanation.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }
    setFilteredQuestions(tempQuestions);
    setCurrentQuestionIndex(0); // Reset to first question of filtered set
    setShowAllMode(false); // Exit show all mode when filter/search changes
  }, [currentFilter, searchTerm]);

  const score = useMemo(() => {
    return auxiliaryMachineryQuestions.reduce((acc, question) => {
      if (userAnswers[question.id] === question.correct) {
        return acc + 1;
      }
      return acc;
    }, 0);
  }, [userAnswers]);

  const answeredCount = Object.keys(userAnswers).length;
  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const handleSelectAnswer = (questionId: number, selectedOption: number) => {
    if (userAnswers[questionId] === undefined) { // Only allow answering once
      setUserAnswers((prev) => ({ ...prev, [questionId]: selectedOption }));
      if (answeredCount + 1 === totalQuestions) {
          setTimeout(() => setShowResults(true), 1000);
      }
    }
  };

  const handleResetProgress = () => {
    if (confirm('Apakah Anda yakin ingin menghapus semua progress jawaban?')) {
      setUserAnswers({});
      setShowResults(false);
      setCurrentQuestionIndex(0);
      setSearchTerm('');
      setCurrentFilter('all');
      setFilteredQuestions(auxiliaryMachineryQuestions);
      setShowAllMode(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showSuccess('Progress latihan telah direset!');
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentQuestionIndex === filteredQuestions.length - 1 && answeredCount === totalQuestions) {
        setShowResults(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleShowRandomQuestion = () => {
    if (filteredQuestions.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
      setCurrentQuestionIndex(randomIndex);
      setShowAllMode(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleShowAllQuestions = () => {
    setShowAllMode(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterByTopic = (topic: string) => {
    setCurrentFilter(topic);
    setSearchTerm(''); // Clear search when filtering by topic
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const results = useMemo(() => {
    if (!showResults || totalQuestions === 0) return null;
    const correctCount = score;
    const incorrectCount = totalQuestions - correctCount;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    return { correctCount, incorrectCount, percentage };
  }, [showResults, score, totalQuestions]);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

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

      {/* Controls and Filters */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
        <div className="relative flex-grow max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            type="text"
            placeholder="Cari soal..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="pl-9 pr-3 py-2 rounded-md border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <Button onClick={handleShowAllQuestions} variant="outline">📚 Tampilkan Semua</Button>
        <Button onClick={handleShowRandomQuestion} variant="outline">🎲 Soal Acak</Button>
        <Button onClick={handleResetProgress} variant="destructive">🔄 Reset Progress</Button>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {Object.keys(topicNames).map(topic => (
          <Button
            key={topic}
            variant={currentFilter === topic ? 'default' : 'outline'}
            onClick={() => handleFilterByTopic(topic)}
            className={cn(
              "px-4 py-2 rounded-full text-sm",
              currentFilter === topic ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            )}
          >
            {topicNames[topic]}
          </Button>
        ))}
      </div>

      {/* Question Display */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 && (
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800">🔍 Tidak ada soal yang ditemukan</h3>
              <p className="text-gray-600 mt-2">Coba gunakan kata kunci yang berbeda atau ubah filter topik.</p>
            </CardContent>
          </Card>
        )}

        {showAllMode ? (
          filteredQuestions.map((q) => {
            const isAnswered = userAnswers[q.id] !== undefined;
            const isCorrect = userAnswers[q.id] === q.correct;
            const userAnswer = userAnswers[q.id];

            return (
              <Card key={q.id} className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-semibold text-gray-800">Soal {q.id}</CardTitle>
                  <Badge variant="secondary">{topicNames[q.topic]}</Badge>
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 leading-relaxed mb-4">{q.question}</h3>
                  <div className="grid gap-3">
                    {q.options.map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className={cn(
                          "text-left justify-start h-auto whitespace-normal py-3",
                          isAnswered && index === q.correct && "bg-green-100 border-green-400 text-green-900 hover:bg-green-200",
                          isAnswered && index === userAnswer && index !== q.correct && "bg-red-100 border-red-400 text-red-900 hover:bg-red-200",
                          isAnswered && index !== userAnswer && index !== q.correct && "bg-gray-50 text-gray-500"
                        )}
                        onClick={() => handleSelectAnswer(q.id, index)}
                        disabled={isAnswered}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(97 + index)}.</span>
                        <span>{option}</span>
                      </Button>
                    ))}
                  </div>
                  {isAnswered && (
                    <div className={cn(
                      "mt-6 p-4 rounded-lg border-l-4 flex items-start gap-3",
                      isCorrect ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500"
                    )}>
                      {isCorrect ?
                        <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" /> :
                        <XCircle className="w-6 h-6 text-red-600 mt-1" />
                      }
                      <div>
                        <p className={cn(
                          "font-semibold mb-1",
                          isCorrect ? "text-green-800" : "text-red-800"
                        )}>
                          {isCorrect ? "Jawaban Benar!" : "Jawaban Salah!"}
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                          <span className="font-medium">Jawaban yang benar: {String.fromCharCode(97 + q.correct)}. {q.options[q.correct]}</span>
                          <br />
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        ) : (
          currentQuestion && (
            <Card key={currentQuestion.id} className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold text-gray-800">Soal {currentQuestion.id}</CardTitle>
                <Badge variant="secondary">{topicNames[currentQuestion.topic]}</Badge>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 leading-relaxed mb-4">{currentQuestion.question}</h3>
                <div className="grid gap-3">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = userAnswers[currentQuestion.id] === index;
                    const isCorrect = currentQuestion.correct === index;
                    const isAnswered = userAnswers[currentQuestion.id] !== undefined;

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
                        onClick={() => !isAnswered && handleSelectAnswer(currentQuestion.id, index)}
                        disabled={isAnswered}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(97 + index)}.</span>
                        <span>{option}</span>
                      </Button>
                    );
                  })}
                </div>
                {userAnswers[currentQuestion.id] !== undefined && (
                  <div className={cn(
                    "mt-6 p-4 rounded-lg border-l-4 flex items-start gap-3",
                    userAnswers[currentQuestion.id] === currentQuestion.correct ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500"
                  )}>
                    {userAnswers[currentQuestion.id] === currentQuestion.correct ?
                      <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" /> :
                      <XCircle className="w-6 h-6 text-red-600 mt-1" />
                    }
                    <div>
                      <p className={cn(
                        "font-semibold mb-1",
                        userAnswers[currentQuestion.id] === currentQuestion.correct ? "text-green-800" : "text-red-800"
                      )}>
                        {userAnswers[currentQuestion.id] === currentQuestion.correct ? "Jawaban Benar!" : "Jawaban Salah!"}
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        <span className="font-medium">Jawaban yang benar: {String.fromCharCode(97 + currentQuestion.correct)}. {currentQuestion.options[currentQuestion.correct]}</span>
                        <br />
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        )}
      </div>

      {!showAllMode && filteredQuestions.length > 0 && (
        <div className="flex justify-between mt-8">
          <Button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0} variant="secondary">
            ⬅️ Sebelumnya
          </Button>
          <Button onClick={handleNextQuestion} disabled={currentQuestionIndex === filteredQuestions.length - 1 && answeredCount !== totalQuestions} variant="secondary">
            {currentQuestionIndex === filteredQuestions.length - 1 && answeredCount === totalQuestions ? 'Lihat Hasil' : 'Selanjutnya ➡️'}
          </Button>
        </div>
      )}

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
            <Button onClick={handleResetProgress} size="lg">
              <RotateCw className="w-4 h-4 mr-2" /> Ulangi Latihan
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AuxiliaryMachineryPage;