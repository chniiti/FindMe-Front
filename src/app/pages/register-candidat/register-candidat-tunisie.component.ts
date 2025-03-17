import { Component, ElementRef, ViewChild} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiRoutingServiceTwilio } from '../../services/api-routing-twilio.service';
import { HttpParams } from '@angular/common/http';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';
import { ApiRoutingServiceQuiz } from '../../services/api-routing-quiz.service';

@Component({
  selector: 'app-register-candidat-tunisie',
  templateUrl: './register-candidat-tunisie.component.html',
  styleUrls: ['./register-candidat-tunisie.component.scss']
})
export class RegisterCandidatTunisieComponent {
  
  questions: any[] = []; 
  isSuccess = false; 
  currentPage = 1;
  startDate = new Date();
  startTime = this.startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  isPopupVisible = false;
  isEchecPopupQuizVisible=false;

  // Store quiz responses
  quizResponses: { [key: string]: string } = {};
  isQuizVisible=false;
  registerFormTunisie: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  showPopup = false;
  country = '';
  num = '+216';
  showSuccessPopup = false;
  close = false;
  phoneNumber = '';
  fullPhone = ''; 
  // OTP Variables
  otp1: string = '';
  otp2: string = '';
  otp3: string = '';
  otp4: string = '';
  otp5: string = '';
  otp6: string = '';
  //choisir métier 
  isChoixMetierVisible=false;
  isToggleChecked=false;

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private apiRoutingServiceTwilio: ApiRoutingServiceTwilio, private apiRoutingServiceUser: ApiRoutingServiceUser, private apiRoutingServiceQuiz:  ApiRoutingServiceQuiz

  ) {
    // Initialize form group
    this.registerFormTunisie = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: [''],
      num: [''],
      phoneNumber: ['', Validators.required],
      // residenceType: ['', Validators.required],
      // residenceCardNumber: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      jobIdentification: [false]
    });
  }

  ngOnInit(): void {
    const currentUrl = this.router.url;

    // Determine country based on the URL
    if (currentUrl.includes('register-tunisie')) {
      this.country = 'Tunisie';
      this.num = '+216';
    } else if (currentUrl.includes('register-france')) {
      this.country = 'France';
      this.num = '+33';
    }
    this.registerFormTunisie.patchValue({
      country: this.country,
      num: this.num
    });
    this.startDate = new Date(); // Initialisation de startDate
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

  onSubmit() {
    if (this.registerFormTunisie.valid && this.otpString) {
      const formValue = this.registerFormTunisie.value;
      const registrationDTO = {
        userId: 0,
        firstName: formValue.firstName,
        lastName: formValue.lastName,
        email: formValue.email,
        phone: this.num + formValue.phoneNumber,
        password: formValue.password,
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

      this.apiRoutingServiceUser.requestApi('/api/v1/users/register', registrationDTO, params)
        .subscribe({
          next: (response) => {
            console.log('Registration successful:', response);
            this.openSuccessPopup();
          },
          error: (error) => {
            console.error('Registration failed:', error);
            alert(`Registration failed: ${error.error}`);
          }
        });
    } else {
      Object.keys(this.registerFormTunisie.controls).forEach(key => {
        this.registerFormTunisie.get(key)?.markAsTouched();
      });
    }
  }

  openPopup() {
this.phoneNumber = this.registerFormTunisie.get('phoneNumber')?.value;
this.fullPhone = this.num + this.phoneNumber;
console.log(this.fullPhone);
this.sendOTP(this.fullPhone);

    this.showPopup = true;
  }
  sendOTP(phoneNumber:string){
    const params = new HttpParams().set('phone', phoneNumber);
    this.apiRoutingServiceTwilio.requestApi('/sendotp',null, params).subscribe({
      next: (response: any) => {
        console.log('OTP sent successfully:', response);
        if (response.status === 200) {
          this.openPopup();
        } else {
          console.warn('OTP sending failed:', response.message);
        }
      },
      error: (error: any) => {
        console.error('Error sending OTP:', error);
        if (error.status === 400) {
          alert('Invalid phone number format');
        } else {
          alert('Error sending OTP. Please try again.');
        }
      }
    });
  }
  resendOTP(){
    // console.log(this.fullPhone);
    this.sendOTP(this.fullPhone)
  }
  closePopup() {
    this.closePopupQuiz();
    this.isQuizVisible = false;

    // Get the checkbox element
    const toggleSwitch = document.getElementById('toggleSwitch') as HTMLInputElement;

    // If the checkbox exists, uncheck it
    if (toggleSwitch) {
      toggleSwitch.checked = true;
      toggleSwitch.dispatchEvent(new Event('change'));
    }
    this.isToggleChecked=true;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onClose() {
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
      if(this.isSuccess){
        this.isPopupVisible = true;
      }
      else{
        this.isEchecPopupQuizVisible = true;
      }
  }
  checkIfQuizIsSuccess(): boolean {
    let isSuccess = true;
    for (const question of this.questions) {
      // Compare user's response to correct answer
      console.log(question.id)
      console.log(this.quizResponses)
      if (this.quizResponses[question.id] !== question.correctAnswer) {
        isSuccess = false; // If any answer is incorrect
        break;
      }
    }
    return isSuccess;
  }
  closePopupQuiz(): void {
    this.isPopupVisible = false;
    this.CloseChoixMetier();
  }
  OpenChoixMetier(){
    this.isChoixMetierVisible=true;
  }
  CloseChoixMetier(){
    this.isChoixMetierVisible=false;}

    @ViewChild('metierSelect') metierSelect!: ElementRef;
    OpenQuiz() {
      const TypeMetier = this.metierSelect.nativeElement.value; // Get selected job type
      const params = new HttpParams().set('type', TypeMetier); // Pass job type as a parameter
  
      // Call API to get quiz questions
      this.apiRoutingServiceQuiz.requestApiGet('/api/v1/quiz/questions', params).subscribe(
        (response: any) => {
          this.questions = JSON.parse(response); // Store questions
          console.log(typeof(this.questions))
          console.log("questions: ",this.questions)
          this.isQuizVisible = true; // Show quiz section
        },
        (error) => {
          console.error('Error fetching quiz questions:', error);
          // Handle error appropriately
        }
      );
    }
  CloseQuiz(){
    const toggleSwitch = document.getElementById('toggleSwitch') as HTMLInputElement;
    toggleSwitch.checked = false;
    this.isQuizVisible=false;
    this.CloseChoixMetier();
  }
  CloseEchecPopup(){
    this.isEchecPopupQuizVisible = false;
  }

}
  