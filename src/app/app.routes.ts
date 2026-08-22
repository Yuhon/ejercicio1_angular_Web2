import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Nosotros } from './nosotros/nosotros';
import { Productos } from './productos/productos';
import { Contacto } from './contacto/contacto';
import { salidaGuard } from './guard/salida-guard';
import { authGuard } from './guard/auth-guard';
import { childGuard } from './guard/child-guard';
import { Perfil } from './perfil/perfil';
import { Configuracion } from './configuracion/configuracion';
import { Home2 } from './home2/home2';
import { matchGuard } from './guard/match-guard';

export const routes: Routes = [

    { path: "", component: Home },
    { path: "home", component: Home2, canMatch: [matchGuard] },
    { path: "home", component: Home },
    { path: "nosotros", component: Nosotros },
    { path: "productos", component: Productos, canActivate: [authGuard] },
    { path: "contacto", component: Contacto, canDeactivate: [salidaGuard] },
    {path: "admin",
        canActivateChild: [childGuard],
        children: [
            { path: "perfil", component: Perfil },
            { path: "config", component: Configuracion }
        ]
    },

    { path: "**", component: Home },
];
