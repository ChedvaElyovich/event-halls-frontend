import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { User } from '../../../services/user';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
private fb = inject(FormBuilder);
private userService = inject(User);
private router = inject(Router);

signupForm: FormGroup = this.fb.group({
  tzUser: ['', Validators.required],
  Email: ['', [Validators.required, Validators.email]],
  Password: ['', Validators.required], 
  FullName: ['', Validators.required], 
  Phone: ['', Validators.required]
});
  onSubmit() {
  if (this.signupForm.valid) {
    this.userService.register(this.signupForm.value).subscribe({
      next: (res) => {
        alert('נרשמת בהצלחה! כעת ניתן להתחבר.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        
        if (err.status === 400 || err.status === 409) {
          alert('המייל כבר קיים במערכת, נסי להתחבר.');
        } else {
          alert('שגיאה לא צפויה, נסי שוב מאוחר יותר.');
        }
      }
    });
  }
}
}
