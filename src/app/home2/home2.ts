import { Component, inject } from '@angular/core';
import { Producto } from '../service/producto';
import { Objetivo } from '../service/objetivos/objetivo';

@Component({
  selector: 'app-home2',
  imports: [],
  templateUrl: './home2.html',
  styleUrl: './home2.css',
})
export class Home2 {
  private prodctoService = inject(Producto)
  productos = this.prodctoService.obtenerProductos();

  private objetivoService = inject(Objetivo)

  mision = this.objetivoService.obtenerMision();
  vision = this.objetivoService.obtenerVision();
}
