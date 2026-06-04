import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Count {
  count = signal(0)

  increment(){
    this.count.update(val => val+1)
  }

  decrement(){
    this.count.update(val => val-1)
  }

  reset(){
    this.count.set(0)
  }
}
