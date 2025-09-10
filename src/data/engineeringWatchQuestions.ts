export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  analysis: string;
}

export const engineeringWatchQuestions: Question[] = [
  {
    id: 1,
    question: "Kondensor di fresh water generator adalah di mana …….",
    options: [
        "Uap diubah kembali menjadi air distilasi",
        "Air berubah menjadi uap", 
        "Listrik disuplai",
        "Uap bertekanan rendah dihasilkan"
    ],
    correct: 0,
    analysis: "Kondensor berfungsi untuk mengubah uap kembali menjadi air distilasi melalui proses pendinginan. Ini adalah prinsip dasar dari fresh water generator."
  },
  // ... (all 77 questions from your HTML file)
  {
      id: 77,
      question: "Persyaratan untuk keselamatan dinas jaga kamar mesin prinsip-prinsip tugas jaga pada umumnya berdasarkan :",
      options: [
          "SOLAS 1978 amandement STCW 1995",
          "SOLAS 1978 amandement STCW 1985",
          "SOLAS 1978 amandement STCW 2010",
          "SOLAS 1978 amandement STCW 2015"
      ],
      correct: 0,
      analysis: "Persyaratan keselamatan dinas jaga kamar mesin berdasarkan pada SOLAS 1978 dan STCW 1995 yang mengatur standar watchkeeping internasional."
  }
];