import { Component, inject } from '@angular/core';

/*Método FormBuilder*/

import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  
  /*Método FormBuilder*/
  private formBuilder = inject(FormBuilder);

  profileForm = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    age: ['', [Validators.min(18)]],
    address: ['', [Validators.maxLength(20)]],
    telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(10)]],
    password: ['', [Validators.minLength(6)]]
  });

    enviar(){
    if(this.profileForm.valid){
      alert("Datos enviados correctamente al servidor")
    }else{
      alert("Los valores ingresados no cumplen con el formato correcto")
    }
  }

}
