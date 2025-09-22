import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HolaService } from './holaservice';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  mensaje = 'Cargando...';

  constructor(private holaService: HolaService) {}

  ngOnInit(): void {
    this.holaService.getHola().subscribe({
      next: data => this.mensaje = data,
      error: () => this.mensaje = 'Error al conectar con Spring Boot'
    });
  }
}




