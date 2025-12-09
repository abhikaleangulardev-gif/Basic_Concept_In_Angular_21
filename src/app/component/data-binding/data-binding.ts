import { Component, ElementRef, signal, ViewChild, WritableSignal } from '@angular/core';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-data-binding',
  imports: [DatePipe, CurrencyPipe, FormsModule, UpperCasePipe],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  @ViewChild('isSelectCityName') isSelectCityName!: ElementRef;
  myCityName: string = '';
  myUserName: string = 'Display In User Name';
  mySearchInputText: string = '';
  searchName: string = '';
  myCourseName: string = '';
  mySingalCourseName: WritableSignal<string> = signal<string>('');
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

  //  class Name
  className: string = 'text-primary';

  // inputType
  inputtype: string = 'date';

  constructor() {
    // console.log({courseName: this.courseName, rollNo: this.rollNo, productPrice: this.productPrice, isActived: this.isActived, isDate: this.isDate, isCityList: this.isCityList, isRollList: this.isRollList, isActiveList: this.isActiveList, isCombineDataTypeArrayData: this.isCombineDataTypeArrayData, mystudentName: this.mystudentName, myFullDetailsStudentInfo: this.myFullDetailsStudentInfo, isStudenList: this.isStudenList})
  }

  // selectState:-

  // Change event 
  onCitydisplay(eve: any) {
    alert(`City Name Is ${eve.target.value}`);
  }

  // @ViewChild
  onCityNamedisplay(cityname: string) {
    alert(`City Name Is ${cityname}`);
  }

  // ngModel
  onCityName(city: string) {
    alert(`City Name Is ${city}`);
  }

  // input event
  onUserName(inp: string) {
    console.log(inp);
  }

  //keyDown event
  onKeyDownSearch(eve: KeyboardEvent, val: string) {
    if (eve.keyCode == 13) {
      eve.preventDefault();
      this.searchName = val;
      console.log("Committed Search Value:", this.searchName);
      this.mySearchInputText = '';
    }
  }

  // change in course name use in two way data binding use in ngmodel
  onChangeCourseName(course: string) {
    this.myCourseName = course;
  }

  onChangeCurrentCourseNmae() {
    this.myCourseName = 'React Js'
  }

  onChangeCourseNameSingal() {
    setTimeout(() => this.mySingalCourseName.set('Go Language'), 1000);
  }


}
