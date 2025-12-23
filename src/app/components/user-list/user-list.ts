import { Component, inject, OnInit } from '@angular/core';
import {UserService} from '../../services/user'

@Component({
  selector: 'app-user-list',
  //imports: [],
  //templateUrl: './user-list.html',
  //styleUrl: './user-list.css',
  standalone: true,
  template:`
    <h2>Lista de Usuarios Reactiva</h2>
    <button (click)="userService.loadUsers()">Cargar Usuarios</button>

    @if (userService.users().length > 0) {
      <ul>
        @for (user of userService.users(); track user.id) {
          <li>{{ user.name }} - {{ user.email }}</li>
        }
      </ul>
    } @else {
      <p>No hay usuarios cargados aún.</p>
    }
  `
})

export class UserList {
  userService = inject(UserService); // Inyección moderna
}
