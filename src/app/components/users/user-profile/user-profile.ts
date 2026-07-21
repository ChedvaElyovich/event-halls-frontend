import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { User } from '../../../services/user';

@Component({
  selector: 'app-user-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
 private fb = inject(FormBuilder);
  private userService = inject(User);
  isEditing = false; 
  user: any; 

  
  profileForm: FormGroup = this.fb.group({
   tzUser: [''], 
  email: [''],  
  fullName: [''], 
  phone: [''],
  password: ['']
  });

  ngOnInit() {
  const token = localStorage.getItem('token');
  if (!token) {
    console.log("אין טוקן, לא מנסה לטעון פרופיל");
    return; 
    
  }

  this.userService.getProfile().subscribe({
    next: (res) => {
      this.profileForm.patchValue(res);
      
      
      this.profileForm.disable(); 
    },
    error: (err) => alert('לא ניתן לטעון את הפרופיל')
  });
}
toggleEdit() {
  this.isEditing = !this.isEditing;
  if (this.isEditing) {
    this.profileForm.enable(); 
  } else {
    this.profileForm.disable(); 
  }
}

save() {
  const tz = this.profileForm.get('tzUser')?.value; 
  console.log("שולחת לשרת:", tz);
  this.userService.UpdateUser(tz, this.profileForm.value).subscribe({
    next: () => {
      this.isEditing = false;
      this.profileForm.disable();
      alert('עודכן בהצלחה!');
    },
    error: (err) => alert('שגיאה בעדכון')
  });
}
}
