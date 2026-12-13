import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consulation',
  imports: [RouterLink],
  templateUrl: './consulation.html',
  styleUrl: './consulation.scss',
})
export class Consulation {
  submitted = false;

  submitForm(): void {
    this.submitted = true;
  }
}