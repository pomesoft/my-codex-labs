import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LOG_ENTRIES, LogEntry } from './log-entries';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly entries: LogEntry[] = LOG_ENTRIES;

  formatJson(value: string | null): string {
    if (!value) {
      return 'Sin datos';
    }

    try {
      const parsed = JSON.parse(value);
      return JSON.stringify(parsed, null, 2);
    } catch {
      return value;
    }
  }
}
