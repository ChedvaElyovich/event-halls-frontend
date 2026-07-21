import { Component, inject } from '@angular/core';
import { Hall } from '../../../services/hall';
import { RouterLink } from '@angular/router';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-hall-list',
  imports: [RouterLink,FormsModule,ReactiveFormsModule,AsyncPipe],
  templateUrl: './hall-list.html',
  styleUrl: './hall-list.css',
})
export class HallList {
  private hallService = inject(Hall);
  halls: any[] = [];
  guestsControl = new FormControl(0);
  locationControl = new FormControl('');
  halls$ = this.hallService.halls$;
 loadHalls() {
    this.hallService.GetAllHalls().subscribe({
      next: (data) => {
        this.halls = data; 
      },
      error: (err) => console.error("שגיאה בטעינת אולמות:", err)
    });
  }

  
  ngOnInit() {
    this.hallService.loadAll(); 
  }
onSearch() {
    const guests = this.guestsControl.value || 0;
    const location = this.locationControl.value || '';
    console.log("Values before sending:", guests, location);
    this.hallService.searchHalls(guests, location).subscribe(); // 
  }
clearSearch() {
  
  this.guestsControl.setValue(0);
  this.locationControl.setValue('');
  
  
  this.hallService.loadAll(); 
}
}
