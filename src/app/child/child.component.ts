import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
   @Input('catchInput') studentName:string;//child taking from parent
   //@Output('PostLocationEmitter') LocationEmitter = new EventEmitter(); //child giving to parent
   @Output('PostLocationEmitter') LocationEmitter = new EventEmitter<string>(); //child giving to parent
   //location = "Kadapa";

   btnEvent(){
    //this.studentName=this.studentName + " updated.....";
    //this.studentName=this.studentName + " Reddy.....";
    this.studentName="Mounikaa...";
   }

   eventtPostLoc(){
    //this.LocationEmitter.emit();
    this.LocationEmitter.emit("Kadapa");
   }
}
