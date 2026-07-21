import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Hall } from '../../../services/hall';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-hall',
  imports: [ReactiveFormsModule],
  templateUrl: './add-hall.html',
  styleUrl: './add-hall.css',
})
export class AddHall {
  private fb = inject(FormBuilder);
  private hallService = inject(Hall);
  private router = inject(Router);
  selectedFile: File | null = null;

  hallForm: FormGroup = this.fb.group({
 NameHall: ['', Validators.required],
  City: ['', Validators.required],
  Address: [''],
  ImageUrl: [''],
  Price: [0, [Validators.required, Validators.min(1)]], 
  Capacity: [0, [Validators.required, Validators.min(1)]],
  HasParking: [false],      
  IsAccessible: [false],    
  Description: ['']
});

  save() {
    if (this.hallForm.invalid) {
      alert('נא למלא את כל השדות בצורה תקינה');
      return;
    }

    if (this.selectedFile) {
      // שלב 1: העלאת התמונה
      this.hallService.uploadImage(this.selectedFile).subscribe({
        next: (res: any) => {
          this.hallForm.patchValue({ ImageUrl: res.imageUrl });
          // שלב 2: שמירת האולם אחרי שהתמונה עלתה
          this.submitHall();
        },
        error: (err) => alert('שגיאה בהעלאת תמונה: ' + err.message)
      });
    } else {
      this.submitHall();
    }
  }

  private submitHall() {
    this.hallService.AddHall(this.hallForm.value).subscribe({
      next: () => {
        alert('האולם נוסף בהצלחה!');
        this.router.navigate(['/halls']);
      },
      error: (err) => alert('שגיאה בהוספת האולם: ' + err.message)
    });
  }
  onFileSelected(event: any) {
  this.selectedFile = event.target.files[0];
}


}
