import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterCandidatFranceComponent } from './pages/register-candidat-france/register-candidat-france.component';
import { RegisterCandidatTunisieComponent } from './pages/register-candidat-tunisie/register-candidat-tunisie.component';

const routes: Routes = [
  { path: '', redirectTo: 'register-france', pathMatch: 'full' }, // Default Route
  { path: 'register-france', component: RegisterCandidatFranceComponent },
  { path: 'register-tunisie', component: RegisterCandidatTunisieComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
