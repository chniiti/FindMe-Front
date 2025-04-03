import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-coding-game',
  templateUrl: './coding-game.component.html',
  styleUrls: ['./coding-game.component.scss']
})
export class CodingGameComponent implements OnInit {
  currentQuestionIndex: number = 0;
  timer: number = 120;
  timerInterval: any;
  selectedAnswers: boolean[] = [];
  showResult: boolean = false;
  isCorrect: boolean = false;

  questions = [
    {
      id: 7,
      total: 27,
      title: "Spring Framework",
      content: `Considérer la classe suivante dans une application Spring :\n\npackage com.coolingame.email;\n@Component\npublic class EmailService {\n    private final EmailClient emailClient;\n    public EmailService(EmailClient emailClient) {\n    this.emailClient = emailClient;\n    }\n    // ...\n}`,
      problem: "L'application ne parvient pas à démarrer et renvoie une exception. Quelle pourrait être la cause ?",
      options: [
        { text: "EmailClient est une interface, mais aucune classe implémentant l'interface n'a été définie", correct: true },
        { text: "EmailClient est une classe, mais il manque à sa définition l'annotation @Component (ou un autre stéréotype de Spring)", correct: true },
        { text: "La classe racine de l'application Spring se trouve dans le package com.coolingame", correct: false },
        { text: "La classe racine de l'application Spring se trouve dans le package com.coolingame.com", correct: false }
      ]
    }
  ];

  ngOnInit() {
    this.startTimer();
    // Initialiser le tableau selectedAnswers
    this.selectedAnswers = new Array(this.questions[0].options.length).fill(false);
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
      } else {
        clearInterval(this.timerInterval);
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  toggleAnswer(index: number) {
    this.selectedAnswers[index] = !this.selectedAnswers[index];
  }

  submitAnswer() {
    const currentQuestion = this.questions[this.currentQuestionIndex];
    this.isCorrect = currentQuestion.options.every((option, i) => 
      option.correct === this.selectedAnswers[i]
    );
    this.showResult = true;
  }

  isSubmitDisabled(): boolean {
    return !this.selectedAnswers.some(answer => answer);
  }
}