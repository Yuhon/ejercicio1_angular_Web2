import { Component } from '@angular/core';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  productos = [
    {id: 1,nombre: "Laptop",precio: 599, stock: 4, img:"https://i.pinimg.com/736x/b1/45/e3/b145e37390636434c36b9f9f6be0c751.jpg"},
    {id: 2,nombre: "PC Gamer",precio: 1600, stock:5, img:"https://i.pinimg.com/736x/45/88/fa/4588fa8638eb77305cd7e80babb24bc3.jpg"},
    {id: 3,nombre: "Microfono",precio: 80, stock:8, img:"https://i.pinimg.com/1200x/c4/01/d1/c401d11931223e434876bf4855cd653a.jpg"},
    {id: 4,nombre: "Teclado",precio: 180, stock:0, img:"https://i.pinimg.com/736x/77/92/a8/7792a8203df47dc4046e7989650bdfaa.jpg"},
  ]

  nombre = "Carlos";
  edad = "23"

}
