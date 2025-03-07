import {  NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InfoCardsComponent } from './components/info-cards/info-cards.component';
import { RegisterCandidatFranceComponent } from './pages/register-candidat-france/register-candidat-france.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { RegisterCandidatTunisieComponent } from './pages/register-candidat-tunisie/register-candidat-tunisie.component';
import { RegisterFormComponentFrance } from './components/register-form-france/register-form.component';
import { RegisterFormComponentTunisie } from './components/register-form-tunisie/register-form.component';
import { NavbarComponent } from './components/Navbar/Navbar.component';
import { VerificationTelephoniqueComponent } from './components/Pop-Up-Verification-Telephonique/VerificationTelephonique.component';
import { CompteCreerWithSucessComponent } from './components/Pop-Up-CompteCreerWithSucess/CompteCreerWithSucess.component';

import { SessionLoginComponent } from './pages/session-login/session-login.component';
import { MotDePasseOublierComponent } from './pages/mot-de-passe-oublier/mot-de-passe-oublier.component';
import { ReinitialiserMotPasseComponent } from './pages/reinitialiser-mot-passe/reinitialiser-mot-passe.component';

import { QuizComponent } from './components/quiz/quiz.component';
import { provideHttpClient, withFetch } from '@angular/common/http';



@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    RegisterFormComponentFrance,
    RegisterFormComponentTunisie,
    InfoCardsComponent,
    RegisterCandidatFranceComponent,
    RegisterCandidatTunisieComponent,
    VerificationTelephoniqueComponent,
    CompteCreerWithSucessComponent,

    SessionLoginComponent,
    MotDePasseOublierComponent,
    ReinitialiserMotPasseComponent,
    QuizComponent,

  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule,
    FormsModule,

   
  ],

  providers: [
    provideClientHydration(), provideHttpClient(withFetch()),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
