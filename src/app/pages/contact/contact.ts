import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  submitted = false;

  submitForm(): void {
    this.submitted = true;
  }
}