import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;

  creds = [
    {
      username: 'suprotik',
      password: 'password'
    }
  ]

  constructor(private fb: FormBuilder,private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    //console.log("hello");
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const username = this.loginForm.get('username')?.value;
      const password = this.loginForm.get('password')?.value;
      const valid = this.creds.some(x => x.username === username && x.password === password);
      if (!valid) {
        alert("Invalid creds");
        localStorage.clear();
      } else {
        alert("Correct creds");
        localStorage.setItem("username", "suprotik");
        localStorage.setItem("isActive", "true");
        this.router.navigate(['/posts']);
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

}
