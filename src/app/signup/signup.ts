import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.html'
})
export class Signup {

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  signupForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, this.gmailValidator]],
    password: ['', [Validators.required, this.passwordValidator]],
    isAbove16: [false],
    agreeTerms: [false]
  });


  gmailValidator(control: AbstractControl) {
    return control.value && !control.value.endsWith('@gmail.com')
      ? { gmailInvalid: true }
      : null;
  }


  passwordValidator(control: AbstractControl) {
    return control.value && !/\d/.test(control.value)
      ? { noNumber: true }
      : null;
  }

  isFormInvalid(): boolean {
    const form = this.signupForm.value;
    return this.signupForm.invalid || !form.isAbove16 || !form.agreeTerms;
  }


  onSubmit() {
    if (this.isFormInvalid()) return;

    this.http.post('https://api.test.com/signup', this.signupForm.value)
      .subscribe({
        next: () => {
          console.log('Signup successful');
          this.signupForm.reset();
        },
        error: err => console.error('Signup failed', err)
      });
  }
}
