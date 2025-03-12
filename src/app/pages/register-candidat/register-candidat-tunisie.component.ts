import { Component} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiRoutingServiceTwilio } from '../../services/api-routing-twilio.service';
import { HttpParams } from '@angular/common/http';
import { ApiRoutingServiceUser } from '../../services/api-routing-user.service';

@Component({
  selector: 'app-register-candidat-tunisie',
  templateUrl: './register-candidat-tunisie.component.html',
  styleUrls: ['./register-candidat-tunisie.component.scss']
})
export class RegisterCandidatTunisieComponent {
  questions = [
    {
      title: 'Quiz 1: Notions de Base en Programmation - What is 5 + 5?',
      options: ['10', '37', 'Erreur de syntaxe', 'null'],
      correctAnswer: '10',
      name: 'quiz1'
    },
    {
      title: 'Quiz 2: Concepts de Réseau - What is the localhost IP address?',
      options: ['127.0.0.1', '192.168.0.1', '8.8.8.8', '255.255.255.0'],
      correctAnswer: '127.0.0.1',
      name: 'quiz2'
    },
    {
      title: 'Quiz 3: Sécurité Informatique - What is a tool that blocks unauthorized access to a network?',
      options: ['Antivirus', 'Spyware', 'Firewall', 'Proxy'],
      correctAnswer: 'Firewall',
      name: 'quiz3'
    },
    {
      title: 'Quiz 4: Systèmes d\'Exploitation - Which of the following is a popular operating system?',
      options: ['Windows', 'MacOS', 'Linux', 'Android'],
      correctAnswer: 'Windows',
      name: 'quiz4'
    },
    {
      title: 'Quiz 5: Langages de Programmation - Which of the following is a popular programming language?',
      options: ['Java', 'Python', 'C++', 'JavaScript'],
      correctAnswer: 'JavaScript',
      name: 'quiz5'
    },
    {
      title: 'Quiz 6: Bases de Données - Which of the following is a popular database management system?',
      options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
      correctAnswer: 'MySQL',
      name: 'quiz6'
    }
  ];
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

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private apiRoutingServiceTwilio: ApiRoutingServiceTwilio, private apiRoutingServiceUser: ApiRoutingServiceUser) {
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
      // Prepare DTO from form values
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
    console.log("thabet feya ya aziz")
    const params = new HttpParams().set('phone', phoneNumber);
    this.apiRoutingServiceTwilio.requestApi('/sendotp',null, params).subscribe({
      next: (response: any) => {
        console.log('OTP sent successfully:', response);
        if (response.status === 200) {
          this.openPopup();
        } else {
          console.warn('OTP sending failed:', response.message);
          // Show error to user
        }
      },
      error: (error: any) => {
        console.error('Error sending OTP:', error);
        if (error.status === 400) {
          // Handle invalid phone number case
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
    for (const question of this.questions) {
      if (this.quizResponses[question.name] !== question.correctAnswer) {
        return false; 
      }
    }
    return true; // Retourne true si toutes les réponses sont correctes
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
  OpenQuiz(){
    this.isQuizVisible=true;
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
