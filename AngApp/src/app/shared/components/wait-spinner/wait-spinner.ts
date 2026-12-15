import { Component, computed, input } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

type ProgressSpinnerMode = 'determinate' | 'indeterminate';

@Component({
  selector: 'app-wait-spinner',
  imports: [MatProgressSpinner, MatBadge],
  templateUrl: './wait-spinner.html',
  styleUrl: './wait-spinner.css'
})
export class WaitSpinner {
  readonly value = input<number>(0);
  readonly diameter = input<number>(100);
  mode = computed(() => this.value() > 0 ? "determinate" : "indeterminate");
}
