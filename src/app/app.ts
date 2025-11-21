import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  name:string='Ayaan Singh';
  age: number=7;
  description: string= "A Class 1 student learning basic stuff"

}
