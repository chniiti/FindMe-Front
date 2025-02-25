import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InfoCardsComponent } from './components/info-cards/info-cards.component';
import { RegisterCandidatFranceComponent } from './pages/register-candidat-france/register-candidat-france.component';
import { ReactiveFormsModule } from '@angular/forms';

import { RegisterCandidatTunisieComponent } from './pages/register-candidat-tunisie/register-candidat-tunisie.component';
import { RegisterFormComponentFrance } from './components/register-form-france/register-form.component';
import { RegisterFormComponentTunisie } from './components/register-form-tunisie/register-form.component';
import { NavbarComponent } from './components/Navbar/Navbar.component';
import { VerificationTelephoniqueComponent } from './components/Pop-Up-Verification-Telephonique/VerificationTelephonique.component';
import { CompteCreerWithSucessComponent } from './components/Pop-Up-CompteCreerWithSucess/CompteCreerWithSucess.component';
import { QuizComponent } from './components/quiz/quiz.component';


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
    QuizComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
