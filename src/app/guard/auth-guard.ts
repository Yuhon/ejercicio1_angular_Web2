import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const auth = inject(Auth);

  if(auth.estarLogueado()){
    return true;
  }else{
    alert("Para ingresar debes iniciar sesión")
    return router.navigate(["/contacto"]);
  }

};
