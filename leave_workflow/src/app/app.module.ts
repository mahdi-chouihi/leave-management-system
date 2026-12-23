import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { CalendarModule } from 'primeng/calendar';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { LeaveFormComponent } from './leave-form/leave-form.component';
import { PostLoginComponent } from './post-login/post-login.component';
import { StatusCheckComponent } from './status-check/status-check.component';
import { NotifcardComponent } from './notifcard/notifcard.component';
import { NotificationComponent } from './notification/notification.component';
import { IconComponent } from './icon/icon.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { LeaveUpdateComponent } from './leave-update/leave-update.component';
import { authInterceptor } from './auth.interceptor';

@NgModule({
  declarations: [
    AppComponent, LoginComponent, LeaveFormComponent, PostLoginComponent,
    StatusCheckComponent, NotifcardComponent, NotificationComponent,
    IconComponent, DatePickerComponent, LeaveUpdateComponent
  ],
  imports: [
    BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule, CalendarModule,
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule
  ],
  providers: [
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}