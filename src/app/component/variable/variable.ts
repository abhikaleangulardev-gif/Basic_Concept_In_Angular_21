import { Component } from '@angular/core';

@Component({
  selector: 'app-variable',
  imports: [],
  templateUrl: './variable.html',
  styleUrl: './variable.css',
})
export class Variable {
  // var courseName = 'angular 21';

  // Type Of Variable:-

  //A.String:-
  courseName: string = 'Angular 21';

  //B.Number:-
  rollNo: number = 21;
  productPrice: number = 230.20;

  //C.Boolean:-
  isActived: boolean = true;

  //D.Date:-
  isDate: Date = new Date();

  //E.Array assign Data Type:-
  isCityList: string[] = ['Amravati', 'Pune', 'Banglore', 'Delhi', 'Bhopal'];

  isRollList: number[] = [12, 34, 55, 63, 19];

  isActiveList: boolean[] = [true, false, true, false];

  isCombineDataTypeArrayData: (string | number | boolean)[] = ['Amravati', 23, true];

  //F.Object assing Data Type:-

  mystudentName:
    // assign data type
    {
      firstname: string,
      lastname: string
    } =
    // assign value;
    {
      firstname: 'abhishek',
      lastname: 'kale'
    };

  // this object inside we can create in one object as well as array.
  myFullDetailsStudentInfo:
    {
      firstname: string,
      lastname: string,
      contact: number,
      age: number,
      email: string,
      address: {
        city: string,
        state: string,
        pinCode: number
      },
      skills: string[]
    } =
    {
      firstname: 'abhishek',
      lastname: 'kale',
      contact: 2323232323,
      age: 23,
      email: 'abhi@gmail.com',
      address: {
        city: 'pune',
        state: 'MH',
        pinCode: 222303
      },
      skills: ['html', 'css', 'bootstrap', 'typescript', 'javascript', 'angular', 'angluar material', 'rxjs', 'ngrx', 'graphql', 'formly-form']
    }

  // Array of Object assign data type

  isStudenList:
    // assign to the data type
    { fullname: string, age: number }[]
    =
    [
      { fullname: 'abhishek kale', age: 23 },
      { fullname: 'mohit kale', age: 33 },
      { fullname: 'rohit kale', age: 43 },
    ]

  constructor() {
    console.log({courseName: this.courseName, rollNo: this.rollNo, productPrice: this.productPrice, isActived: this.isActived, isDate: this.isDate, isCityList: this.isCityList, isRollList: this.isRollList, isActiveList: this.isActiveList, isCombineDataTypeArrayData: this.isCombineDataTypeArrayData, mystudentName: this.mystudentName, myFullDetailsStudentInfo: this.myFullDetailsStudentInfo, isStudenList: this.isStudenList})
  }
}
