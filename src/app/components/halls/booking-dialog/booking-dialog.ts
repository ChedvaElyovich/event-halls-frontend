import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EventService } from '../../../services/event';
import { DatePipe } from '@angular/common';
import { User } from '../../../services/user';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-booking-dialog',
  imports: [DatePipe],
  templateUrl: './booking-dialog.html',
  styleUrl: './booking-dialog.css',
})
export class BookingDialog {
  
  private eventService = inject(EventService);
  private authService = inject(User);
  private dialogRef = inject(MatDialogRef<BookingDialog>);
  data = inject(MAT_DIALOG_DATA);

  confirmBooking() {
  console.log("הפונקציה confirmBooking התחילה!"); 
const dateString = new Date(this.data.selectedDate).toLocaleDateString('en-CA');
  const userString = localStorage.getItem('currentUser');
  const currentUser = userString ? JSON.parse(userString) : null;
  const d = new Date(this.data.selectedDate);
  const localDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());

  if (!currentUser?.email) {
    alert("נא להתחבר למערכת כדי לבצע הזמנה.");
    return;
  }

  const newEvent = {
    dateEvent: dateString, 
    hallId: Number(this.data.hallId),
    email: JSON.parse(localStorage.getItem('currentUser')!).email
  };

  this.eventService.addEvent(newEvent).subscribe({
    next: () => {
      alert("ההזמנה התקבלה בהצלחה!");
      this.dialogRef.close(true); 
    },
    error: (err) => alert("שגיאה בשרת")
  });
}
  private formatDate(date: any): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}T00:00:00`;
  }

  getHebrewDayOfWeek(date: any): string {
  const days = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const d = new Date(date);
  return days[d.getDay()];
}

getHebrewDate(date: any): string {
  const d = new Date(date);
  
  
  const day = new Intl.DateTimeFormat('he-u-ca-hebrew', { day: 'numeric' }).format(d);
  const month = new Intl.DateTimeFormat('he-u-ca-hebrew', { month: 'long' }).format(d);
  
  
  const hebrewDays = ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "יא", "יב", "יג", "יד", "טו", "טז", "יז", "יח", "יט", "כ", "כא", "כב", "כג", "כד", "כה", "כו", "כז", "כח", "כט", "ל"];
  const dayInLetters = hebrewDays[parseInt(day)];

  return `${dayInLetters} ${month} תשפ"ו`;
}

  close() { 
    this.dialogRef.close(); 
  }
}