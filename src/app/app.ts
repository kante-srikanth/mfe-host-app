import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RemoteWrapperComponent } from './remote-wrapper/remote-wrapper';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RemoteWrapperComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('dashboard-host');
  ssoData = {
    name: 'Sri Kanth',
    email: 'srikanth@example.com',
    token: 'secure-token-123',
  };
}
