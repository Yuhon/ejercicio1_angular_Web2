import { Component, inject } from '@angular/core';
import { Producto } from '../service/producto';
import { Objetivo } from '../service/objetivos/objetivo';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private prodctoService = inject(Producto)
  productos = this.prodctoService.obtenerProductos();

  private objetivoService = inject(Objetivo)

  mision = this.objetivoService.obtenerMision();
  vision = this.objetivoService.obtenerVision();
}
