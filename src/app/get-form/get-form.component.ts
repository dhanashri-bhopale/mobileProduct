import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-form',
  templateUrl: './get-form.component.html',
  styleUrls: ['./get-form.component.scss']
})
export class GetFormComponent implements OnInit {

  constructor(
    private _matDialogRef : MatDialogRef<GetFormComponent>
  ) { }

  ngOnInit(): void {
  }

  onClose(){
    this._matDialogRef.close()
  }

  @ViewChild('signUpForm') signUpForm !: NgForm

  onSubmit(){
    if(this.signUpForm.valid){
      this._matDialogRef.close()
    }
  }

}
