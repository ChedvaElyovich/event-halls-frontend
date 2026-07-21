import { Component,inject } from '@angular/core';
import { ReactiveFormsModule,FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../../services/user';

@Component({
  selector: 'app-user-login',
  imports: [ReactiveFormsModule],
  templateUrl: './user-login.html',
  styleUrl: './user-login.css',
})
export class UserLogin {
  private fb = inject(FormBuilder);
  private authService = inject(User);
  private router = inject(Router);
  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      
      
      const { username, password } = this.loginForm.value;
    
    
    this.authService.login({ mail: username!, password: password! }).subscribe({
      next: (success) => {
        if (success) {
          this.router.navigate(['/events']);
        } else {
          alert('שם משתמש או סיסמה שגויים');
        }
      },
      error: (err) => console.error('שגיאה:', err)
    });
      
    }
  }
}
