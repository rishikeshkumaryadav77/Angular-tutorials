import { Component, signal } from '@angular/core';
import { ChildComponent } from './child-component/child-component';

@Component({
  selector: 'app-root',
  imports: [ChildComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  username: string = "rishi"
}
