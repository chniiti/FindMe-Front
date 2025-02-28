import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterCandidatFranceComponent } from './pages/register-candidat-france/register-candidat-france.component';
import { RegisterCandidatTunisieComponent } from './pages/register-candidat-tunisie/register-candidat-tunisie.component';

import { SessionLoginComponent } from './pages/session-login/session-login.component';
import { MotDePasseOublierComponent } from './pages/mot-de-passe-oublier/mot-de-passe-oublier.component';
import { ReinitialiserMotPasseComponent } from './pages/reinitialiser-mot-passe/reinitialiser-mot-passe.component';
import { AcceuilFindMeComponent } from './pages/acceuil-find-me/acceuil-find-me.component';


import { QuizComponent } from './components/quiz/quiz.component';


const routes: Routes = [
  { path: '', redirectTo: 'register-france', pathMatch: 'full' }, // Default Route
  { path: 'register-france', component: RegisterCandidatFranceComponent },
  { path: 'register-tunisie', component: RegisterCandidatTunisieComponent },

  { path: 'session-login', component: SessionLoginComponent },
  { path: 'mot-de-passe-oublier', component: MotDePasseOublierComponent },
  { path: 'reinitialiser-mot-passe', component: ReinitialiserMotPasseComponent },
  { path: 'acceuil-find-me', component: AcceuilFindMeComponent },

  {path:'quiz', component: QuizComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
