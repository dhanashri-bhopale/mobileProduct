import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MobileDashboardComponent } from './mobile-dashboard/mobile-dashboard.component';
import { MobileCardComponent } from './mobile-card/mobile-card.component';

import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';

import { GetFormComponent } from './get-form/get-form.component';
import { FormsModule } from '@angular/forms';
import { A11yModule } from "@angular/cdk/a11y";

@NgModule({
  declarations: [
    AppComponent,
    MobileDashboardComponent,
    MobileCardComponent,
    GetFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatDialogModule,
    MatIconModule,
    A11yModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
