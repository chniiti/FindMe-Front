import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-quiz-seulepage',
  templateUrl: './quiz-seulepage.component.html',
  styleUrl: './quiz-seulepage.component.scss'
})
export class QuizSeulepageComponent {

  startDate!: Date;
  startTime!: string;
  showPopup = true;
  answers: any = {};

  quizForm = new FormGroup({
    quiz1: new FormControl('', Validators.required),
    quiz2: new FormControl('', Validators.required),
    quiz3: new FormControl('', Validators.required),
    quiz4: new FormControl('', Validators.required),
    quiz5: new FormControl('', Validators.required),
    quiz6: new FormControl('', Validators.required),
  });

  constructor() { }

  ngOnInit(): void {
    this.startDate = new Date();
    this.startTime = this.startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  isFormValid(): boolean {
    return this.quizForm.valid;
  }

  submitQuiz(): void {
    if (this.isFormValid()) {
      console.log('Quiz submitted with answers:', this.quizForm.value);
      // You can now send the answers to your backend or perform other actions
    } else {
      alert('Please answer all questions!');
    }
  }

  closeQuizPopup(): void {
    this.showPopup = false;
  }
}

