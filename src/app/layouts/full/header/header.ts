import { Component } from '@angular/core';
import { MatMenuModule } from "@angular/material/menu";
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-header',
  imports: [MatMenuModule, MatIcon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

}
