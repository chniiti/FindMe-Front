import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login: FormGroup;
  showPassword = false;


  constructor(private fb: FormBuilder, private router: Router) {
      this.login = this.fb.group({

        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
      });
  }

  ngOnInit(): void {
  }
  onSubmit() {
  }


  togglePasswordVisibility() {
    console.log("test")
    this.showPassword = !this.showPassword;
  }
  
  navigate(){
    this.router.navigate(['/acceuil-find-me'])
  }

}

