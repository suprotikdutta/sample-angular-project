import { Component } from '@angular/core';
import { LoginComponent } from '../login/login.component';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent {

}
