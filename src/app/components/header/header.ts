import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faMagnifyingGlass,faHeart,faUser,faBagShopping,faTruck} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  faMagnifyingGlass = faMagnifyingGlass;
  faHeart = faHeart;
  faUser = faUser;
  faBagShopping = faBagShopping;
  faTruck = faTruck;
}
