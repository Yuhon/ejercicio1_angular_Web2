import { Service } from '@angular/core';

@Service()
export class Auth {

    private user = "admin"
    private password = "clave123"

    login(usuario: string, contrasenia: string):boolean {
        if(usuario === this.user && contrasenia === this.password){
            localStorage.setItem("token",this.user);
            return true;
        }else{
            return false;
        }
    }

    logout(){
        localStorage.removeItem("token");
        alert("Sesión cerrada correctamente")
    }

    estarLogueado():boolean {
        return localStorage.getItem("token") !== null; 
    }
}
