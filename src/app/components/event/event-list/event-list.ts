import { Component,inject,ChangeDetectorRef } from '@angular/core';
import {EventService} from '../../../services/event'
import { EventItem } from '../../../calsses/event.model';
import { DatePipe } from '@angular/common';
import { User } from '../../../services/user';
import { Router } from '@angular/router';


@Component({
  selector: 'app-event-list',
  imports: [DatePipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private eventService = inject(EventService);
  private userService = inject(User);
  private cdr = inject(ChangeDetectorRef);
  events: EventItem[] = [];
  private router = inject(Router);
  
  ngOnInit() {
  this.loadBookings();
}
loadBookings() {
    const userMail = this.userService.currentUser;
    if (!userMail) {
    this.router.navigate(['/login']);
    return;
  }
    this.eventService.getEventsByUser(userMail).subscribe(data => {
        this.events = data;
        this.cdr.detectChanges();
      });
    
  }
onDelete(eventToDelete: EventItem) {
  if (confirm(`האם לבטל את האירוע בתאריך ${eventToDelete.dateEvent}?`)) {
    // 1. קריאה לשרת למחיקה
    this.eventService.deleteEvent(eventToDelete.hallName, new Date(eventToDelete.dateEvent)).subscribe({
      next: () => {
        alert("האירוע בוטל בהצלחה!");
        
        
      
        this.loadBookings(); 
      },
      error: (err) => {
        console.error("שגיאה במחיקה:", err);
        alert("לא ניתן היה למחוק את האירוע.");
      }
    });
  }
}
onCancelRequest(eventItem: any) {
  const reason = prompt("מהי סיבת הביטול?");
  if (reason) {
    this.eventService.requestCancellation(eventItem.id, reason).subscribe({
      next: () => {
        alert("בקשת הביטול נשלחה בהצלחה!");
        this.loadBookings();
      },
      error: (err) => alert("שגיאה בשליחת הבקשה")
    });
  }
}

}
