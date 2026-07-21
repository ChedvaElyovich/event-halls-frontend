import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Hall } from '../../../services/hall';
import { HallCalendar } from '../hall-calendar/hall-calendar';
import { GoogleMapsModule } from '@angular/google-maps';

@Component({
  selector: 'app-hall-details',
  imports: [HallCalendar, GoogleMapsModule],
  templateUrl: './hall-details.html',
  styleUrl: './hall-details.css',
})
export class HallDetails {
 
private route = inject(ActivatedRoute);
  private hallService = inject(Hall);
  private cdr = inject(ChangeDetectorRef); 
  hall: any = null;
  center: google.maps.LatLngLiteral = { lat: 31.7683, lng: 35.2137 }; 
  markerPosition: google.maps.LatLngLiteral = { lat: 31.7683, lng: 35.2137 };

  ngOnInit() {
  this.route.paramMap.subscribe(params => {
   
    const id = params.get('id'); 
    
    if (id) {
      
      this.hallService.GetHallById(Number(id)).subscribe({
        next: (data) => {
    console.log("האובייקט הגיע:", data);
    if (data) {
        this.hall = data;
        this.updateMapLocation();
    }
    this.cdr.detectChanges(); 
},
        error: (err) => console.error("שגיאה:", err)
      });
    }
  });
}
updateMapLocation() {
    const geocoder = new google.maps.Geocoder();
    const address = `${this.hall.address}, ${this.hall.city}, Israel`;
    
    geocoder.geocode({ address: address }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const location = results[0].geometry.location;
        this.center = { lat: location.lat(), lng: location.lng() };
        this.markerPosition = this.center;
        this.cdr.detectChanges();
      }
    });
  }
  }

