import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  stuName = "Swapna";
  stuLocation="";
  getLocation(value:any){
    //console.log("Trigger from child...")
    console.log(value);
    this.stuLocation = value;
  }
}
