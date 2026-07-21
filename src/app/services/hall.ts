import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Hall {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7191/api/Halls'; 
  private hallsSubject = new BehaviorSubject<any[]>([]);
halls$ = this.hallsSubject.asObservable(); 

  
  GetAllHalls(): Observable<any[]> {
    return this.http.get<any[]>('https://localhost:7191/api/Halls');
  }
GetHallByName(name: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/by-name/${name}`);
}

GetHallById(id: number): Observable<any> {
  
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}
loadAll() {
  this.http.get<any[]>('https://localhost:7191/api/Halls').subscribe(data => this.hallsSubject.next(data));
}

searchHalls(guests: number, location: string) {
  let params = new HttpParams()
  // רק אם הערך באמת קיים וגדול מ-0, נוסיף אותו
  if (guests && guests > 0) {
    params = params.set('NumberOfGuests', guests.toString());
  }
  
  // רק אם הערך קיים ולא ריק, נוסיף אותו
  if (location && location.trim().length > 0) {
    params = params.set('Location', location);
  }
    

  return this.http.get<any[]>(`${this.apiUrl}/search-by-criteria`, { params })
    .pipe(tap(data => this.hallsSubject.next(data))); 
}
AddHall(hall: any) {
  
  return this.http.post(`${this.apiUrl}/add`, hall);
}
uploadImage(file: File): Observable<any> {
  const formData = new FormData();
  formData.append('file', file);
  return this.http.post(`${this.apiUrl}/upload-image`, formData);
}
}
