import { Component, inject, signal } from '@angular/core';

/*Método FormBuilder*/

import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { Auth } from '../service/auth/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  
  /*Método FormBuilder*/
  private formBuilder = inject(FormBuilder);
  private auth = inject(Auth);
  private router = inject(Router);

  errorLogin = signal(false);

  registrarForm = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    age: ['', [Validators.min(18)]],
    address: ['', [Validators.maxLength(20)]],
    telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(10)]],
    password: ['', [Validators.minLength(6)]]
  });

    enviar(){
    if(this.registrarForm.valid){
      console.log(this.registrarForm.value);
      alert("Datos enviados correctamente al servidor")
    }else{
      alert("Los valores ingresados no cumplen con el formato correcto")
    }
  }

  /////

  loginForm = this.formBuilder.group({
    name: ['', [Validators.required]],
    password: ['', [Validators.minLength(6)]]
  })

  ingresar(){
    if(this.loginForm.valid){
      const user = this.loginForm.value.name;
      const password = this.loginForm.value.password;

      const exito = this.auth.login(user!, password!);

      if(exito){
        alert("Sesión iniciada correctamente")
        console.log("Sesión iniciada");
      }else{
        this.errorLogin.set(true);
        console.log("Errorddd");
      }
    }
  }

  logout(){
    this.auth.logout()
  }

  salirPagina(){
    return this.loginForm.dirty;
  }


}
