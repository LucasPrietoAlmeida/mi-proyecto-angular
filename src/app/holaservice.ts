import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HolaService {
  private apiURL = 'http://localhost:8080/api/hola';

  constructor(private http: HttpClient) {}

  getHola(): Observable<string> {
    return this.http.get(this.apiURL, { responseType: 'text' });
  }
}




