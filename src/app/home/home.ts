import { Component, OnInit } from '@angular/core';
import { Signup } from '../auth/signup/signup';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BestSeller } from "../best-seller/best-seller";
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [MatIconModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  constructor(private dialog:MatDialog) { }

  ngOnInit(): void {
  }

  handleSignUpAction() {
    const dialogConfig = new MatDialogConfig;
    dialogConfig.width = '550px';
    this.dialog.open(Signup, dialogConfig);
  }
  scrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

}
