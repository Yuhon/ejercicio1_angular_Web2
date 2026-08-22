import { CanDeactivateFn } from '@angular/router';
import { Contacto } from '../contacto/contacto';

export const salidaGuard: CanDeactivateFn<Contacto> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {

  const esValido = component.salirPagina();

  if(esValido){
    return confirm("Estas seguro de querer salir de la página?")
  }

  return true;
};
