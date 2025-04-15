import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiRoutingServiceTwilio } from '../../services/api-routing-twilio.service';
import { HttpParams } from '@angular/common/http';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { ApiRoutingServiceQuiz } from '../../services/api-routing-quiz.service';
import { AuthService } from '../../services/auth.service';
import { DocumentServiceService } from '../../services/document-service.service';

@Component({
  selector: 'app-register-candidat-tunisie',
  templateUrl: './register-candidat-tunisie.component.html',
  styleUrls: ['./register-candidat-tunisie.component.scss']
})
export class RegisterCandidatTunisieComponent implements OnInit {
  questions: any[] = [];
  isSuccess = false;
  currentPage = 1;
  startDate = new Date();
  startTime = this.startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  isPopupVisible = false;
  isEchecPopupQuizVisible = false;
  showHint = false;
  showPasswordHint = false;
  invalidCharEntered = false;
  isQuizPassed = false;
  isCarteSejour =false;
  quizResponses: { [key: string]: string } = {};
  isQuizVisible = false;
  registerFormTunisie: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  showPopup = false;
  country = '';
  residenceType='';
  num = '_';
  showSuccessPopup = false;
  close = false;
  phoneNumber = '';
  email = '';
  ResidenceTypeValid=false;
  emailErrorMessage: string = '';
  isLoading: boolean = false;
  isLoadingVerification: boolean = false;


  otp1: string = '';
  otp2: string = '';
  otp3: string = '';
  otp4: string = '';
  otp5: string = '';
  otp6: string = '';

  isChoixMetierVisible = false;
  isToggleChecked = false;

  @ViewChild('metierSelect') metierSelect!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private apiRoutingServiceTwilio: ApiRoutingServiceTwilio,
    private apiRoutingServiceUser: ApiRoutingServiceUser,
    private apiRoutingServiceQuiz: ApiRoutingServiceQuiz,
    private authService: AuthService, 
    private documentService: DocumentServiceService
  ) {
    this.registerFormTunisie = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: [''],
      residenceType:[''],
      num: [''],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[2459]\\d{7}$')]],
      password: ['', [
        Validators.required,
        Validators.minLength(4),
        this.validatePasswordComplexity
      ]],
      confirmPassword: ['', Validators.required],
      jobIdentification: [false]
    }, { validators: this.matchPasswordValidator });
  }

  ngOnInit(): void {
    this.startDate = new Date();
    this.startTime = this.startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  get otpString(): string {
    return `${this.otp1}${this.otp2}${this.otp3}${this.otp4}${this.otp5}${this.otp6}`;
  }

  moveToNext(event: Event, nextInput: HTMLInputElement | null) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1 && nextInput) {
      nextInput.focus();
    }
  }

  showEmailHint() {
    this.showHint = true;
  }

  hideEmailHint() {
    this.showHint = false;
  }

  showPasswordHintPopup() {
    this.showPasswordHint = true;
  }

  hidePasswordHintPopup() {
    this.showPasswordHint = false;
  }

  validatePasswordComplexity(control: FormControl): { [key: string]: boolean } | null {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{4,}$/;
    if (!passwordRegex.test(control.value)) {
      return { 'invalidPasswordFormat': true };
    }
    return null;
  }

  matchPasswordValidator(group: FormGroup): Validators | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      group.get('confirmPassword')?.setErrors({ passwordMismatch: true });
    } else {
      group.get('confirmPassword')?.setErrors(null);
    }
    return null;
  }

  onSubmit() {
    this.isLoadingVerification=true;
    console.log(this.isToggleChecked)
    if (this.registerFormTunisie.valid && this.otpString && this.isToggleChecked) {
        const formValue = this.registerFormTunisie.value;
        const registrationDTO = {
            userId: 0,
            firstName: formValue.firstName,
            lastName: formValue.lastName,
            email: formValue.email,
            phone: this.num + formValue.phoneNumber,
            password: formValue.password,
            residenceType:formValue.residenceType,
            address: '',
            dateOfBirth: '',
            sexe: '',
            nomSociete: '',
            linkedinUrl: '',
            role: 'CANDIDAT'
        };
        console.log(registrationDTO);
        console.log(this.otpString);
        const params = new HttpParams().set('otp', this.otpString);

        this.apiRoutingServiceUser.requestApi('/register', registrationDTO, params)
            .subscribe({
                next: (response) => {
                    console.log('Registration successful:', response);
                    this.isLoadingVerification=false;
                    this.openSuccessPopup();
                },
                error: (error) => {
                    console.error('Registration failed:', error);
                    alert(`Registration failed: ${error.error}`);
                }
            });
            //aziz don't forget to return this part
    // } else if (!this.isToggleChecked) {
    //     alert('Vous devez d\'abord activer l\'identification de métier pour créer un compte.');
    } else {
        Object.keys(this.registerFormTunisie.controls).forEach(key => {
            this.registerFormTunisie.get(key)?.markAsTouched();
        });
    }
}


  openPopup() {
    this.email = this.registerFormTunisie.get('email')?.value;
    console.log(this.email);
    this.emailErrorMessage='';
    this.isLoading = true;
    this.sendOTP(this.email);
  }

  sendOTP(email: string) {
    const params = new HttpParams().set('email', email);
    console.log(email)
    this.apiRoutingServiceUser.requestApi('/generate',params).subscribe({
      next: (response: any) => {
        console.log('OTP sent successfully:', response);
        
        this.isLoading = false;
        this.showPopup = true;
      },
      error: (error: any) => {
        console.error('Error sending OTP:', error);
        if (error.status === 400) {
          this.isLoading=false
          this.emailErrorMessage = 'Email déjà utilisé';
        } else {
          alert('Error Serveur not working. Please try again.');
        }
      }
    });
  }

  resendOTP() {
    this.sendOTP(this.email);
  }

  closePopup() {
    this.closePopupQuiz();
    this.isQuizVisible = false;

    const toggleSwitch = document.getElementById('toggleSwitch') as HTMLInputElement;

    if (toggleSwitch) {
      toggleSwitch.checked = true;
      toggleSwitch.dispatchEvent(new Event('change'));
    }
    this.isToggleChecked = true;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onClose() {
    console.log('Bouton de fermeture cliqué');
    this.showPopup = false;
  }

  openSuccessPopup() {
    this.showSuccessPopup = true;
  }

  navigateToVerifPage() {
    this.router.navigate(['/verif']);
  }

  goToPage(pageNumber: number): void {
    this.currentPage = pageNumber;
  }

  showPopupQuiz(): void {
    this.isSuccess = this.checkIfQuizIsSuccess();
    if (this.isSuccess) {
      this.isPopupVisible = true;
    } else {
      this.isEchecPopupQuizVisible = true;
    }
  }

checkIfQuizIsSuccess(): boolean {
    let correctCount = 0;
    for (const question of this.questions) {
        if (this.quizResponses[question.id] === question.correctAnswer) {
            correctCount++;
        }
    }
    const successThreshold = Math.ceil(this.questions.length * (2 / 3)); // Calculate 2/3 threshold
    return correctCount >= successThreshold; // Return true if correct count meets or exceeds the threshold
}


  closePopupQuiz(): void {
    this.isPopupVisible = false;
    this.CloseChoixMetier();
  }


  
OpenQuiz() {
  const TypeMetier = this.metierSelect.nativeElement.value;
  const params = new HttpParams().set('type', TypeMetier);

  this.apiRoutingServiceQuiz.requestApiGet('/api/v1/quiz/questions', params).subscribe(
    (response: any) => {
      try {
        const allQuestions = JSON.parse(response);
        
        // Validate response format
        if (!Array.isArray(allQuestions)) {
          throw new Error('Invalid questions format');
        }

        // Process questions
        const uniqueQuestions = this.removeDuplicates(allQuestions);
        const selectedQuestions = this.selectRandomQuestions(uniqueQuestions, 3);

        this.questions = selectedQuestions;
        this.isQuizVisible = true;

        console.log('Processed questions:', {
          originalCount: allQuestions.length,
          uniqueCount: uniqueQuestions.length,
          selectedCount: selectedQuestions.length,
          selectedQuestions: this.questions
        });

      } catch (error) {
        console.error('Error processing questions:', error);
      }
    },
    (error) => {
      console.error('Error fetching quiz questions:', error);
    }
  );
}

// Utility functions
private removeDuplicates(questions: any[]): any[] {
  const uniqueMap = new Map();
  questions.forEach(question => {
    if (question?.id) {  // Assuming questions have unique IDs
      uniqueMap.set(question.id, question);
    }
  });
  return Array.from(uniqueMap.values());
}

private selectRandomQuestions(questions: any[], count: number): any[] {
  if (questions.length <= count) return [...questions];
  
  // Fisher-Yates shuffle algorithm
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

  OpenChoixMetier() {
    this.isChoixMetierVisible = true;
  }

  CloseChoixMetier() {
    this.isChoixMetierVisible = false;
  }


  toggleSwitchChanged(event: any) {
    this.isToggleChecked = event.target.checked;
    if (event.target.checked) {
        this.OpenChoixMetier();
    }
}

  CloseQuiz() {
    this.isToggleChecked=false; 
    const toggleSwitch = document.getElementById('toggleSwitch') as HTMLInputElement;
    toggleSwitch.checked = false;
    this.isQuizVisible = false;
    this.CloseChoixMetier();
  }

  CloseEchecPopup() {
    this.isEchecPopupQuizVisible = false;
  }

  limitInputLength(event: KeyboardEvent) {
    const inputElement = event.target as HTMLInputElement;
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];

    if (!/^[0-9]$/.test(event.key) && !allowedKeys.includes(event.key)) {
        event.preventDefault();
        this.invalidCharEntered = true;
    } else {
        this.invalidCharEntered = false;
    }

    // Also limit the length
    if (inputElement.value.length >= 8 && event.key !== 'Backspace' && !allowedKeys.includes(event.key)) {
        event.preventDefault();
    }
}
  onPhoneNumberInput() {
    this.registerFormTunisie.get('phoneNumber')?.updateValueAndValidity();
  }
  onCountryChange(): void {
    const country = this.registerFormTunisie.get('country')?.value;
    if (country === 'Tunisie') {
      this.num = '+216';
      this.country='Tunisie'
    } else if (country === 'France') {
      this.num = '+33';
      this.country='France'
    } else {
      this.num = '';
    }
  }
  //Upload document séjour
  openPopupCarteSejour(){
    this.isCarteSejour=true;
  }
  closePopupCarteSejour(){
    this.isCarteSejour=false;
  }

  isResidenceTypeValid(): void {
    const residenceType = this.registerFormTunisie.get('residenceType')?.value;
    console.log(residenceType);
    
    if (residenceType === 'type1' || residenceType === 'type2') {
      this.ResidenceTypeValid = true;
    } else {
      this.ResidenceTypeValid = false;
    }
  }

}
