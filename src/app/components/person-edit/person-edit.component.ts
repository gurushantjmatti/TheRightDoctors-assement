import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PeopleService, Person } from '../../services/people.service';

@Component({
  selector: 'app-person-edit',
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  personForm: FormGroup;
  personId: number;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private peopleService: PeopleService
  ) {
    this.personForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['']
    });
  }

  ngOnInit() {
    this.personId = +this.route.snapshot.paramMap.get('id');
    this.loadPerson();
  }

  loadPerson() {
    this.peopleService.getPerson(this.personId).subscribe(
      person => {
        this.personForm.patchValue({
          name: person.name,
          email: person.email,
          phone: person.phone
        });
        this.loading = false;
      },
      error => {
        console.error('Error loading person:', error);
        this.loading = false;
      }
    );
  }

  onSubmit() {
    if (this.personForm.valid) {
      const updatedPerson: Person = {
        id: this.personId,
        ...this.personForm.value
      };

      this.peopleService.updatePerson(this.personId, updatedPerson).subscribe(
        response => {
          alert('Person updated successfully!');
          this.router.navigate(['/people']);
        },
        error => {
          console.error('Error updating person:', error);
          alert('Error updating person');
        }
      );
    }
  }

  cancel() {
    this.router.navigate(['/people']);
  }
}