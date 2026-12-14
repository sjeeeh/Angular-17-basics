import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './units/navbar/navbar';
import { Footer } from './units/footer/footer';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';

@Component({
  imports: [RouterOutlet, Navbar, Footer, Home, Contact],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Myapp');
}
