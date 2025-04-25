import { NgModule } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InfoCardsComponent } from './components/info-cards/info-cards.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/Navbar/Navbar.component'; 
import { CompteCreerWithSucessComponent } from './components/Pop-Up-CompteCreerWithSucess/CompteCreerWithSucess.component';
import { SessionLoginComponent } from './pages/session-login/session-login.component';
import { MotDePasseOublierComponent } from './pages/mot-de-passe-oublier/mot-de-passe-oublier.component';
import { ReinitialiserMotPasseComponent } from './pages/reinitialiser-mot-passe/reinitialiser-mot-passe.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { RegisterCandidatTunisieComponent } from './pages/register-candidat/register-candidat-tunisie.component';
import { CreezCvComponent } from './components/creez-cv/creez-cv.component';
import { LoginComponent } from './components/login/login.component';
import { PopupEchecQuizComponent } from './components/popup-echec-quiz/popup-echec-quiz.component';
import { PopupSuccessQuizComponent } from './components/popup-success-quiz/popup-success-quiz.component';
import { QuizSeulepageComponent } from './components/quiz-seulepage/quiz-seulepage.component';
import { VerificationComponent } from './components/verification/verification.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { CvInformationPersonnellesComponent } from './pages/cv-information-personnelles/cv-information-personnelles.component';
import { UploadCvComponent } from './components/upload-cv/upload-cv.component';
import { UploadCvPdfComponent } from './pages/upload-cv-pdf/upload-cv-pdf.component';
import { InformationCvComponent } from './components/information-cv/information-cv.component';
import { CvManuelleComponent } from './pages/cv-manuelle/cv-manuelle.component';
import { ProfilComponent } from './components/profil/profil.component';
import { AuthService } from './services/auth.service';
import { ProfilPageComponent } from './pages/profil-page/profil-page.component';
import { CometenceProfessionnelPopupComponent } from './components/cometence-professionnel-popup/cometence-professionnel-popup.component';
import { CertifDiplomeComponent } from './components/certif-diplome/certif-diplome.component';
import { ModelCvComponent } from './components/model-cv/model-cv.component';
import { ListDocumentComponent } from './components/list-document/list-document.component';
import { CarteProfilCandiatComponent } from './components/carte-profil-candiat/carte-profil-candiat.component';
import { VisualisationCvComponent } from './components/visualisation-cv/visualisation-cv.component';
import { SauvegardeCvComponent } from './components/sauvegarde-cv/sauvegarde-cv.component';
import { PopupCvComponent } from './components/popup-cv/popup-cv.component';
import { MissionDetailsComponent } from './pages/mission-details/mission-details.component';
import { MissionsPageComponent } from './pages/missions-page/missions-page.component';
import { SearchFilterMissionComponent } from './components/search-filter-mission/search-filter-mission.component';
import { MissionCarteComponent } from './components/mission-carte/mission-carte.component';
import { MissionDescriptionComponent } from './components/mission-description/mission-description.component';
import { CodingameStepComponent } from './components/codingame-step/codingame-step.component';
import { TypeSejourComponent } from './components/type_sejour/type_sejour.component';
import { CandidatEspaceComponent } from './espace/candidat/candidat.component';
import { InterfaceCertifComponent } from './components/interface-certif/interface-certif.component';
import { CarteTypeSejourComponent } from './components/carte-type-sejour/carte-type-sejour.component';




@NgModule({  
  declarations: [
    AppComponent,
    NavbarComponent,
    InfoCardsComponent,
    RegisterCandidatTunisieComponent,
    CompteCreerWithSucessComponent,
    SessionLoginComponent,
    MotDePasseOublierComponent,
    ReinitialiserMotPasseComponent,
    QuizComponent,
    CreezCvComponent,
    LoginComponent,
    PopupEchecQuizComponent,
    PopupSuccessQuizComponent,
    QuizSeulepageComponent,
    VerificationComponent,
    LoginPageComponent,
    CvInformationPersonnellesComponent,
    UploadCvComponent,
    UploadCvPdfComponent,
    InformationCvComponent,
    CvManuelleComponent,
    ProfilComponent,
    ProfilPageComponent,
    CometenceProfessionnelPopupComponent,
    CertifDiplomeComponent,
    ModelCvComponent,
    ListDocumentComponent,
    CarteProfilCandiatComponent,
    VisualisationCvComponent,
    SauvegardeCvComponent,
    PopupCvComponent,
    MissionDetailsComponent,
    MissionsPageComponent,
    SearchFilterMissionComponent,
    MissionCarteComponent,
    MissionDescriptionComponent,
    TypeSejourComponent , 
    CodingameStepComponent,
    CandidatEspaceComponent,
    InterfaceCertifComponent,
    CarteTypeSejourComponent
     

  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    CommonModule,
],

  exports: [
    InformationCvComponent
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch()),
    AuthService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
