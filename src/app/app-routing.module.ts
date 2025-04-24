import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SessionLoginComponent } from './pages/session-login/session-login.component';
import { MotDePasseOublierComponent } from './pages/mot-de-passe-oublier/mot-de-passe-oublier.component';
import { ReinitialiserMotPasseComponent } from './pages/reinitialiser-mot-passe/reinitialiser-mot-passe.component';
import { AcceuilFindMeComponent } from './pages/acceuil-find-me/acceuil-find-me.component';


import { QuizComponent } from './components/quiz/quiz.component';

import { RegisterCandidatTunisieComponent } from './pages/register-candidat/register-candidat-tunisie.component';

import { CvInformationPersonnellesComponent } from './pages/cv-information-personnelles/cv-information-personnelles.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { VerificationComponent } from './components/verification/verification.component';
import { QuizSeulepageComponent } from './components/quiz-seulepage/quiz-seulepage.component';
import { PopupSuccessQuizComponent } from './components/popup-success-quiz/popup-success-quiz.component';
import { PopupEchecQuizComponent } from './components/popup-echec-quiz/popup-echec-quiz.component';
import { UploadCvPdfComponent } from './pages/upload-cv-pdf/upload-cv-pdf.component';
import { InformationCvComponent } from './components/information-cv/information-cv.component';
import { CvManuelleComponent } from './pages/cv-manuelle/cv-manuelle.component';
import { ProfilComponent } from './components/profil/profil.component';
import { AuthGuard } from './guards/auth.guard' 
import { roleGuard } from './guards/role.guard';
import { ProfilPageComponent } from './pages/profil-page/profil-page.component';
import { CometenceProfessionnelPopupComponent } from './components/cometence-professionnel-popup/cometence-professionnel-popup.component';
import { CertifDiplomeComponent } from './components/certif-diplome/certif-diplome.component';
import { ModelCvComponent } from './components/model-cv/model-cv.component';

import { CarteProfilCandiatComponent } from './components/carte-profil-candiat/carte-profil-candiat.component';
import { PopupCvComponent } from './components/popup-cv/popup-cv.component';
import { MissionDetailsComponent } from './pages/mission-details/mission-details.component';
import { MissionsPageComponent } from './pages/missions-page/missions-page.component';
import { ListDocumentComponent } from './components/list-document/list-document.component';
import { CandidatEspaceComponent } from './espace/candidat/candidat.component';
import { AlreadyAuthGuard } from './guards/AlreadyAuthGuard';





const routes: Routes = [
  { path: 'cv', component: CandidatEspaceComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'profil', component: CandidatEspaceComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'register-candidat', component: RegisterCandidatTunisieComponent , canActivate: [AlreadyAuthGuard] },
  { path: 'session-login', component: SessionLoginComponent , canActivate: [AlreadyAuthGuard] },
  { path: 'mot-de-passe-oublier', component: MotDePasseOublierComponent , canActivate: [AlreadyAuthGuard]},
  { path: 'reinitialiser-mot-passe', component: ReinitialiserMotPasseComponent , canActivate: [AlreadyAuthGuard] },
  { path: 'acceuil-find-me', component: AcceuilFindMeComponent },
  { path:'quiz', component: QuizComponent},
  { path: 'sidebar-header-pages', component:CvInformationPersonnellesComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'login', component:LoginPageComponent , canActivate: [AlreadyAuthGuard]},
  { path: 'verif', component: VerificationComponent},
  { path: 'quiz-popup', component: QuizSeulepageComponent},
  { path: 'pop-up-success-quiz', component: PopupSuccessQuizComponent},
  { path: 'pop-up-echec-quiz', component: PopupEchecQuizComponent},
  { path: 'upload-cv', component: UploadCvPdfComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  // { path: 'infromation-cv', component: InformationCvComponent},
  { path: 'candidat-profil', component: ProfilComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'profil-page', component: ProfilPageComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path:  'certif-diplome', component: CertifDiplomeComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'model-cv', component: ModelCvComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'carte-profil-candidat', component: CarteProfilCandiatComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'cv', component: PopupCvComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'ListDocuments', component: ListDocumentComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'popup-carriere-professionnel', component: CometenceProfessionnelPopupComponent},
  { path: 'upload-cv', component: UploadCvPdfComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'infromation-cv', component: InformationCvComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']},},
  { path: 'cv-manuelle', component: CvManuelleComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']}},
  { path: 'MissionDetails/:jobId', component: MissionDetailsComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']}},
  // { path: 'Missions', component: MissionsPageComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']}},
  { path: 'Missions',component: CandidatEspaceComponent, canActivate: [AuthGuard, roleGuard], data: { expectedRole: ['CANDIDAT']}},
   { path: '**', redirectTo: '/login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
