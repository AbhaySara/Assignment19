import { Component } from '@angular/core';
import { EmployeeForm } from './components/employee-form/employee-form';
import { EmployeeList } from './components/employee-list/employee-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeForm, EmployeeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Assignment-19';
}