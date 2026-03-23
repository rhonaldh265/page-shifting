import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, Routes } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

import { HomeComponent } from './home1/home.component';
import { AboutComponent } from './about1/about.component';
const routes: Routes = [
{ path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent }

];
      
@Component({
  selector: 'app-root',
  imports: [MatToolbarModule, MatButtonModule, RouterOutlet],
  templateUrl: './app.component.html'
})
export class App {}

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
});