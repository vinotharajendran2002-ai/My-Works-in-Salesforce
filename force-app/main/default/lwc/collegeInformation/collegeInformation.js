import { LightningElement } from 'lwc';

export default class CollegeInformation extends LightningElement {

isDepartment = false;
isStudent = false;

showDepartment() {

this.isDepartment = true;
this.isStudent = false;

}

showStudent() {

this.isStudent = true;
this.isDepartment = false;

}

}