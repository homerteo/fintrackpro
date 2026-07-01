import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';
import { Router} from '@angular/router'

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected usuario = '';
  protected contrasena = '';

  login() {
    const token = this.authService.createToken();
    if(token) {
      this.router.navigate(['/dashboard']);
    }
  }
}
