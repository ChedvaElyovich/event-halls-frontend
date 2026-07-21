import { Routes } from '@angular/router';
import { EventList } from './components/event/event-list/event-list';
import { UserLogin } from './components/users/user-login/user-login';
import { Signup } from './components/users/signup/signup';
import { UserProfile } from './components/users/user-profile/user-profile';
import { HallList } from './components/halls/hall-list/hall-list';
import { HallDetails } from './components/halls/hall-details/hall-details';
import { AddHall } from './components/halls/add-hall/add-hall';
export const routes: Routes = [
    { path: 'login', component: UserLogin },
    { path: 'events', component: EventList },
    { path: 'signup', component: Signup },
    { path: 'profile', component: UserProfile },
    { path: 'halls', component: HallList },
    { path: 'hall-details/:id', component: HallDetails },
    { path: 'add-hall', component: AddHall }, 
    {path:'',component:HallList}
  

];
