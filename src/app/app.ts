import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Variable } from './component/variable/variable';
import { CommonModule } from '@angular/common';
import { DataBinding } from './component/data-binding/data-binding';

@Component({
  selector: 'app-root',
  imports: [CommonModule, DataBinding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicBinding');
}
