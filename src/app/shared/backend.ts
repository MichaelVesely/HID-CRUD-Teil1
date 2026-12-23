import { inject, Injectable } from '@angular/core';
import { Store } from './store';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Backend {
  private http = inject(HttpClient);
  public store = inject(Store);

  public getCourses() {
    this.http.get<any>(`${environment.baseUrl}/courses?_expand=eventLocation`).subscribe((data) => {
      this.store.courses.set(data);
    });
  }

  public getRegistrations() {
    this.http
      .get<any>(`${environment.baseUrl}/registrations?_expand=course`)
      .subscribe((data) => {
        this.store.registrations.set(data);
      });
  }

  public addRegistration(registration: any) {
    this.http.post(`${environment.baseUrl}/registrations`, registration).subscribe((_) => {
      this.getRegistrations();
    });
  }
}
