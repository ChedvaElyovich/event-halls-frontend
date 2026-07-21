import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class User {
  currentUser: any = null;
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7191/api/Users';

  login(credentials: {mail: string, password: string}) {
  return this.http.post<any>(`${this.apiUrl}/login`, null, { 
    params: { mail: credentials.mail, password: credentials.password }
  }).pipe(
    tap((res: any) => { 
      if (res && res.token) { 
        localStorage.setItem('token', res.token);
        const userObj = { email: credentials.mail };
        localStorage.setItem('currentUser', JSON.stringify(userObj));
        
        this.currentUser = credentials.mail; 
      }
    })
  );
}
register(userResources: any) {
  return this.http.post<boolean>(`${this.apiUrl}/signup`, userResources);
}
logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('currentUser'); 
  this.currentUser = null;
}
getProfile() {
  const token = localStorage.getItem('token');
  console.log('Token being sent:', token); 
  const headers = { 'Authorization': `Bearer ${token}` };
  return this.http.get<any>(`${this.apiUrl}/profile`, { headers });
}
getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null; 
}
UpdateUser(tz: string, user: any) {
  return this.http.put(`${this.apiUrl}/${tz}`, user);
}
}
