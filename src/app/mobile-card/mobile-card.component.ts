import { Component, Input, OnInit } from '@angular/core';
import { Imobile } from '../shared/model/mobile';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetFormComponent } from '../get-form/get-form.component';

@Component({
  selector: 'app-mobile-card',
  templateUrl: './mobile-card.component.html',
  styleUrls: ['./mobile-card.component.scss']
})
export class MobileCardComponent implements OnInit {

  constructor(
    private _matSnackBar : MatSnackBar,

    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  @Input() mobile !: Imobile

  count:number = 0
  onClick(){
   if(this.count < 2){
     this.count++
    this._matSnackBar.open(`${this.count} ${this.mobile.name} has been Added to Cart`, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration:3000
   })
  }
  }

  onBuy(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true

    let matDialogRef = this._matDialog.open(GetFormComponent, matConfig)

  }

}
