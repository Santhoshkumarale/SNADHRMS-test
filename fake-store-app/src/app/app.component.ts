import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly authService = inject(AuthService);
  title = 'Fake Store Assessment';

  ngOnInit(): void {
    console.log('AppComponent: ngOnInit');
    console.log(
      'AppComponent: token in localStorage =',
      this.authService.getToken() ? 'present — Home/Products access allowed' : 'missing — user must login'
    );
  }

  ngOnDestroy(): void {
    console.log('AppComponent: ngOnDestroy');
  }
}
