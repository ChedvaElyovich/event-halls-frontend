import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../../services/user';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private userService = inject(User); 
private router = inject(Router);  
isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

     
 logout() {
  this.userService.logout();        
  this.router.navigate(['/login']);  
}
}
