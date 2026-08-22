import { Injectable } from '@angular/core';

@Injectable({
    providedIn: "root",
})
export class Objetivo {
    obtenerMision(){
        return("La misión de este proyecto es....")
    }
    obtenerVision(){
        return("La visión de este proyecto es....")
    }
}
