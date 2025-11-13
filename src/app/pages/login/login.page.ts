import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, NavController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  formularioLogin: FormGroup;

  constructor(
    public fb: FormBuilder, 
    public alertController: AlertController,
    public navCtrl: NavController
  ) { 
    this.formularioLogin = this.fb.group({
      usuario: ['', [Validators.required, Validators.email]], 
      contrasena: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  async ingresar() {
    if (this.formularioLogin.invalid) {
      const alert = await this.alertController.create({
        header: 'Datos Incompletos',
        message: 'Por favor llena todos los campos correctamente.',
        buttons: ['Aceptar']
      });
      await alert.present();
      return;
    }

    const usuarioIngresado = this.formularioLogin.value.usuario;
    const contrasenaIngresada = this.formularioLogin.value.contrasena;

   
    var usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    
    const usuarioValido = usuarios.find((u: any) => 
      u.usuario === usuarioIngresado && u.contrasena === contrasenaIngresada
    );

    
    if (usuarioValido) {
      const alert = await this.alertController.create({
        header: '¡Bienvenido!',
        message: 'Credenciales válidas. Has iniciado sesión.',
        buttons: ['Aceptar']
      });
      await alert.present();
      
    } else {
      const alert = await this.alertController.create({
        header: 'Acceso Denegado',
        message: 'Usuario o contraseña incorrectos. (O no te has registrado aún).',
        buttons: ['Aceptar']
      });
      await alert.present();
    }
  }
}