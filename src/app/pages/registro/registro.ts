import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-registro',
  standalone: true,

  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatButtonModule],
  templateUrl: './registro.html', 
  styleUrls: ['./registro.scss'] 
})

export class Registro implements OnInit { 

  public registroForm!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      age: [null, [Validators.required, Validators.min(18)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      terms: [false, [Validators.requiredTrue]]
    }, {
      validators: this.passwordsMatchValidator
    });
  }


  passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const formGroup = control as FormGroup;
    const pass = formGroup.get('password')?.value;
    const confirmPass = formGroup.get('confirmPassword')?.value;

    if (pass !== confirmPass) {
      return { mismatch: true };
    } else {
      return null;
    }
  }

  onSubmit(): void {
    this.registroForm.markAllAsTouched();

    if (this.registroForm.invalid) {
      console.warn('Formulario inválido.');
      return; 
    }

    console.log('Formulario Válido. Datos:');
    console.log(this.registroForm.value);
  }

  get username() { return this.registroForm.get('username'); }
  get email() { return this.registroForm.get('email'); }
  get age() { return this.registroForm.get('age'); }
  get password() { return this.registroForm.get('password'); }
  get confirmPassword() { return this.registroForm.get('confirmPassword'); }
  get terms() { return this.registroForm.get('terms'); }

}