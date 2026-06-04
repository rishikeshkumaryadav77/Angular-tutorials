import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Count} from './store/count';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(public count:Count){}
}
