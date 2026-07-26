import { ChangeDetectorRef, Component, inject, Input, SimpleChanges, ViewChild } from '@angular/core';
import { EventService } from '../../../services/event';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCalendar, MatCalendarCellClassFunction, MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { BookingDialog } from '../booking-dialog/booking-dialog';


@Component({
  selector: 'app-hall-calendar',
  imports: [MatDatepickerModule,MatNativeDateModule],
  templateUrl: './hall-calendar.html',
  styleUrl: './hall-calendar.css',
})
export class HallCalendar {
  @ViewChild(MatCalendar) calendar!: MatCalendar<Date>;
 @Input() hallId!: number;
  takenDates: Date[] = [];
  private eventService = inject(EventService);
  private cdr = inject(ChangeDetectorRef); 
  private dialog = inject(MatDialog);
  minDate: Date = new Date();

  ngOnChanges(changes: SimpleChanges) {
  if (changes['hallId'] && this.hallId) {
    this.loadTakenDates();
  }else {
    console.warn("Hall ID is missing, waiting for data...");
  }
}

loadTakenDates() {
  if (!this.hallId) return;

  this.eventService.getTakenDates(this.hallId).subscribe({
   next: (dates) => {
  console.log("השרת החזיר:", dates);
  console.log("דוגמה לתאריך הראשון:", dates[0]);

      this.takenDates = dates;
      
      
      if (this.calendar) {
        this.calendar.updateTodaysDate(); 
      }
    }
  });
}


 private getDateString(date: Date): string {
  const d = new Date(date);
  return d.toISOString().split('T')[0]; 
}

onDateSelected(date: Date | null) {
  if (!date) return;

  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedCheck = new Date(date);
  selectedCheck.setHours(0, 0, 0, 0);

  if (selectedCheck < today) {
    alert("לא ניתן לבחור תאריך עבר!");
    return;
  }

  const dateStr = this.getDateString(date);
  const isTaken = this.takenDates.some(d => this.getDateString(new Date(d)) === dateStr);

  if (isTaken) {
    alert("תאריך זה תפוס כבר!");
    return;
  }

  const dialogRef = this.dialog.open(BookingDialog, {
    data: { selectedDate: date.toISOString(), hallId: this.hallId } 
  });

  dialogRef.afterClosed().subscribe(result => {
    console.log("הדיאלוג נסגר, תוצאה:", result);
    if (result === true) { 
      this.loadTakenDates(); 
      this.calendar.updateTodaysDate(); 
    }
  });
}

dateClass: MatCalendarCellClassFunction<Date> = (cellDate, view) => {
  if (view !== 'month') return '';

  // המרת תאריך הלוח למחרוזת YYYY-MM-DD
  const cellDateStr = cellDate.toLocaleDateString('en-CA'); // en-CA מחזיר YYYY-MM-DD בלי שינויי זמן
  
  // השוואה ישירה מול המחרוזות שקיבלנו מהשרת
  const isTaken = this.takenDates.some(d => {
    const takenStr = new Date(d).toLocaleDateString('en-CA');
    return takenStr === cellDateStr;
  });

  return isTaken ? 'booked-date' : '';
};
}

