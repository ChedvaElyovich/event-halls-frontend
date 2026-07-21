import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable}from 'rxjs'
import { EventItem} from '../calsses/event.model';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7191/api/Events';
  getEvents() {
    return this.http.get<EventItem[]>(this.apiUrl);
  }
  getAllEvents() {
  return this.http.get<any[]>(this.apiUrl);
}
  getEventsByUser(mail: string) {
    
    return this.http.get<any[]>(`https://localhost:7191/api/Users/my-events?mail=${mail}`);
  }
  getTakenDates(hallId: number) {
  return this.http.get<Date[]>(`${this.apiUrl}/taken-dates/${hallId}`);
}
  addEvent(event: any) {
  return this.http.post(`${this.apiUrl}/add`, event);
}
deleteEvent(hallName: string, date: Date | string): Observable<any> {
  const d = new Date(date);
  // שימוש ב-toISOString שמוודא פורמט אחיד
  const dateStr = d.toISOString(); 
  
  const url = `${this.apiUrl}/by-name?hallName=${encodeURIComponent(hallName)}&date=${dateStr}`;
  return this.http.delete(url, { responseType: 'text' });
}

updateEvent(hallName: string, oldDate: Date, newEventData: any): Observable<any> {
  const dateStr = oldDate.toISOString();
  return this.http.put(`${this.apiUrl}/by-name?hallName=${hallName}&oldDate=${dateStr}`, newEventData);
}
requestCancellation(eventId: number, reason: string): Observable<any> {
  return this.http.put(`${this.apiUrl}/request-cancel?eventId=${eventId}`, JSON.stringify(reason), {
    headers: { 'Content-Type': 'application/json' }
  });
}

}
