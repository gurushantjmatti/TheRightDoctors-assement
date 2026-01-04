import { Component, OnInit } from '@angular/core';
import { PeopleService, Person } from '../../services/people.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {
  people: Person[] = [];
  loading: boolean = true;

  constructor(
    private peopleService: PeopleService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadPeople();
  }

  loadPeople() {
    this.peopleService.getAllPeople().subscribe(
      data => {
        this.people = data;
        this.loading = false;
      },
      error => {
        console.error('Error loading people:', error);
        this.loading = false;
      }
    );
  }

  editPerson(id: number) {
    this.router.navigate(['/edit', id]);
  }

  deletePerson(id: number) {
    this.router.navigate(['/delete', id]);
  }
}