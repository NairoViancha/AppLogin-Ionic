import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AlertController, NavController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {

  formularioRegistro: FormGroup;

  constructor(
    public fb: FormBuilder, 
    public alertController: AlertController,
    public navCtrl: NavController
  ) {
    this.formularioRegistro = this.fb.group({
      usuario: ['', [Validators.required, Validators.email]],
      contrasena: ['', [
        Validators.required,
        Validators.minLength(6),
        this.validarAlfanumerico
      ]]
    });
  }

  ngOnInit() {}

  validarAlfanumerico(control: AbstractControl) {
    const patron = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
    if (control.value && !patron.test(control.value)) {
      return { alfanumerico: true };
    }
    return null;
  }

  async guardar() {
    if (this.formularioRegistro.invalid) {
      const alert = await this.alertController.create({
        header: 'Datos Incorrectos',
        message: 'Revisa que el correo sea válido y la contraseña tenga letras y números (mínimo 6).',
        buttons: ['Aceptar']
      });
      await alert.present();
      return;
    }

    
    
    const nuevoUsuario = this.formularioRegistro.value;
    
   
    var usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    
    if (usuarios.find((usuario: any) => usuario.usuario === nuevoUsuario.usuario)) {
      const alert = await this.alertController.create({
        header: '¡Ups!',
        message: 'Este correo ya ha sido registrado anteriormente.',
        buttons: ['Aceptar']
      });
      await alert.present();
      return;
    }

    
    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    const alert = await this.alertController.create({
      header: '¡Éxito!',
      message: 'Usuario registrado correctamente.',
      buttons: ['Aceptar']
    });
    await alert.present();
    
    
    this.navCtrl.navigateRoot('/login');
  }
}