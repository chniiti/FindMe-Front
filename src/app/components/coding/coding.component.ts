import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-coding',
  templateUrl: './coding.component.html',
  styleUrls: ['./coding.component.scss']
})
export class CodingComponent implements OnInit, OnDestroy {
  currentQuestionIndex: number = 0;
  timer: number = 120;
  timerInterval: any;
  selectedAnswers: boolean[] = [];
  showResult: boolean = false;
  isCorrect: boolean = false;
  answerSubmitted: boolean = false;

  questions = [
    {
      id: 7,
      total: 27,
      title: "Spring Framework",
      content: `package com.coolingame.email;\n@Component\npublic class EmailService {\n    private final EmailClient emailClient;\n    public EmailService(EmailClient emailClient) {\n    this.emailClient = emailClient;\n    }\n    // ...\n}`,
      problem: "L'application ne parvient pas à démarrer et renvoie une exception. Quelle pourrait être la cause ?",
      options: [
        { text: "EmailClient est une interface, mais aucune classe implémentant l'interface n'a été définie", correct: true },
        { text: "EmailClient est une classe, mais il manque à sa définition l'annotation @Component (ou un autre stéréotype de Spring)", correct: true },
        { text: "La classe racine de l'application Spring se trouve dans le package com.coolingame", correct: false },
        { text: "La classe racine de l'application Spring se trouve dans le package com.coolingame.com", correct: false }
      ]
    },
    {
      id: 8,
      total: 27,
      title: "Angular",
      content: "Question sur Angular...",
      problem: "Problème Angular?",
      options: [
        { text: "Option 1", correct: true },
        { text: "Option 2", correct: false }
      ]
    }
    // Ajoutez d'autres questions ici
  ];

  ngOnInit() {
    this.startTimer();
    this.initializeAnswers();
  }

  ngOnDestroy() {
    clearInterval(this.timerInterval);
  }

  initializeAnswers() {
    this.selectedAnswers = new Array(this.currentQuestion.options.length).fill(false);
  }

  get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

  startTimer() {
    clearInterval(this.timerInterval);
    this.timer = 120;
    this.timerInterval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
      } else {
        clearInterval(this.timerInterval);
        this.timeExpired();
      }
    }, 1000);
  }

  timeExpired() {
    if (!this.answerSubmitted) {
      this.submitAnswer();
    }
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  toggleAnswer(index: number) {
    if (!this.answerSubmitted) {
      this.selectedAnswers[index] = !this.selectedAnswers[index];
    }
  }

  submitAnswer() {
    this.answerSubmitted = true;
    this.showResult = true;
    clearInterval(this.timerInterval);
    
    this.isCorrect = this.currentQuestion.options.every((option, i) => 
      option.correct === this.selectedAnswers[i]
    );
  }

  nextQuestion() {
    this.currentQuestionIndex++;
    this.resetQuestionState();
    this.startTimer();
  }

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.resetQuestionState();
      this.startTimer();
    }
  }

  resetQuestionState() {
    this.selectedAnswers = new Array(this.currentQuestion.options.length).fill(false);
    this.showResult = false;
    this.isCorrect = false;
    this.answerSubmitted = false;
  }

  isSubmitDisabled(): boolean {
    return !this.selectedAnswers.some(answer => answer) || this.answerSubmitted;
  }

  isLastQuestion(): boolean {
    return this.currentQuestionIndex === this.questions.length - 1;
  }
}