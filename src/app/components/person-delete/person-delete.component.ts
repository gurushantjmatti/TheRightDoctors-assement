import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeopleService, Person } from '../../services/people.service';

@Component({
  selector: 'app-person-delete',
  templateUrl: './person-delete.component.html',
  styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
  person: Person;
  personId: number;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private peopleService: PeopleService
  ) { }

  ngOnInit() {
    this.personId = +this.route.snapshot.paramMap.get('id');
    this.loadPerson();
  }

  loadPerson() {
    this.peopleService.getPerson(this.personId).subscribe(
      person => {
        this.person = person;
        this.loading = false;
      },
      error => {
        console.error('Error loading person:', error);
        this.loading = false;
      }
    );
  }

  confirmDelete() {
    this.peopleService.deletePerson(this.personId).subscribe(
      response => {
        alert('Person deleted successfully!');
        this.router.navigate(['/people']);
      },
      error => {
        console.error('Error deleting person:', error);
        alert('Error deleting person');
      }
    );
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}