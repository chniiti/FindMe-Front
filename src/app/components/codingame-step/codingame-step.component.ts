import { Component, EventEmitter, OnInit, Output } from '@angular/core';

import { AuthService } from '../../services/auth.service';
import { AnswerRequest, CodingameService, StartSessionRequest } from '../../services/codingame.service';


@Component({
  selector: 'app-codingame-step',
  templateUrl: './codingame-step.component.html',
  styleUrls: ['./codingame-step.component.scss']
})
export class CodingameStepComponent implements OnInit {
  @Output() finish = new EventEmitter<void>();

  steps = [
    'Niveau',
    'Domaine',
    'Framework',
    'Questions',
    'Résultat'
  ];
  
  levels = [
    { id: 1, label: 'Junior : 0–2 ans' },
    { id: 2, label: 'Senior : 3–5 ans' },
    { id: 3, label: 'Expert : 5 ans et +' }
  ];
  


  domains = [
    { id: 1, name: 'Front-end' },
    { id: 2, name: 'Back-end' },
    { id: 3, name: 'Data engineer' },
    { id: 4, name: 'Cybersecurity' },
    { id: 5, name: 'DevOps' },
    { id: 6, name: 'Full-stack' },
    { id: 7, name: 'Data scientist' },
    { id: 8, name: 'Autre' }
  ];

  frameworks = [
    { id: 1, name: 'Java' },
    { id: 2, name: 'Angular' },
    { id: 3, name: 'C++' },
    { id: 4, name: '.NET' }
  ];

  currentStep = 1;
  levelId: number | null = null;
  domainId: number | null = null;
  frameworkId: number | null = null;

  sessionId: number | null = null;

  questions: any[] = [];
  currentQuestionIndex = 0;
  userResponses: { [questionId: number]: string } = {};

  results: any[] = [];
  elapsedTime: number = 0;
  intervalId: any;
  timeSpent: number = 0;


  constructor(private codingameService: CodingameService , private authService: AuthService) {}

  ngOnInit(): void {}

  selectLevel(levelId: number) {
    this.levelId = levelId;
    this.nextStep();
  }

  selectDomain(domainId: number) {
    this.domainId = domainId;
    this.nextStep();
  }

  selectFramework(frameworkId: number) {
    this.frameworkId = frameworkId;
    this.startSession();
  }

  nextStep() {
    this.currentStep++;
  }

  previousStep() {
    if (this.currentStep > 1) this.currentStep--;
  }

  startSession() {
    if (!this.levelId || !this.domainId) {
      alert("Veuillez sélectionner un niveau et un domaine.");
      return;
    }
    
    console.log('✅ userId utilisé :', this.authService.getUserId());

    const request: StartSessionRequest = {
      levelId: this.levelId,
      domainId: this.domainId
    };

    this.codingameService.startSession(request).subscribe((session) => {
      this.sessionId = session.id;
      this.startTimer();
      this.getQuestions();
      this.nextStep(); // Étape 4
    });
  }

  startTimer() {
    const TOTAL_TIME = 30;
    this.elapsedTime = TOTAL_TIME;
    this.timeSpent = 0;
  
    this.intervalId = setInterval(() => {
      this.elapsedTime--;
      this.timeSpent++;
  
      if (this.elapsedTime <= 0) {
        clearInterval(this.intervalId);
        this.finishTest(); // auto-fin
      }
    }, 1000);
  }
  
  

  getQuestions() {
    if (!this.levelId || !this.domainId || !this.frameworkId) return;
    this.codingameService.getQuestions(this.levelId, this.domainId, this.frameworkId)
      .subscribe((qs) => {
        this.questions = qs;
      });
  }

  submitCurrentAnswer() {
    const question = this.questions[this.currentQuestionIndex];
    const response = this.userResponses[question.id];

    const answer: AnswerRequest = {
      questionId: question.id,
      userResponse: response
    };

    this.codingameService.submitAnswer(this.sessionId!, answer).subscribe(() => {
      this.currentQuestionIndex++;
      if (this.currentQuestionIndex >= this.questions.length) {
        this.finishTest();
      }
    });
  }

  finishTest() {
    clearInterval(this.intervalId);
    this.codingameService.finishSession(this.sessionId!).subscribe((res) => {
      this.results = res;
      this.nextStep();
    });
  }

  restartTest() {
    this.currentStep = 1;
    this.questions = [];
    this.userResponses = {};
    this.results = [];
    this.currentQuestionIndex = 0;
    this.elapsedTime = 0;
  }

  get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

 


}
