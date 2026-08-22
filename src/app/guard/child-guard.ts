import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { Auth } from '../service/auth/auth';

export const childGuard: CanActivateChildFn = (childRoute, state) => {

  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.estarLogueado()){
    return true;
  }else{
    alert("No tienes los permisos para entrar aquí")
    return false;
  }
};
