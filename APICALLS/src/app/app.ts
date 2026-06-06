import { Component } from '@angular/core';
import { ApiCalls } from './api-calls';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  productDetals: any[] = [];

  constructor(private api: ApiCalls) {}

  ngOnInit() {
    this.api.getProduct().subscribe((data: any) => {
      this.productDetals = data.products ?? data;
    });
  }
}

