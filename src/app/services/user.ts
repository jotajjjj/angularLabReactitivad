import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';  


@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  private usersSignal = signal<any[]>([]);

  users= computed(()=> this.usersSignal());
  
  constructor(private http: HttpClient){

  }

  loadUsers(){
  
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe(data => this.usersSignal.set(data)); // Actualiza el Signal

  }

}
