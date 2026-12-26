import { Component, DestroyRef, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormGroupDirective,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Store } from '../../shared/store';
import { Backend } from '../../shared/backend';
import { MatFormField, MatInput, MatInputModule } from '@angular/material/input';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MAT_DATE_LOCALE, MatOption, provideNativeDateAdapter } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelect } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-add-data',
  providers: [provideNativeDateAdapter(), { provide: MAT_DATE_LOCALE, useValue: 'de-AT' }],
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelect,
    MatOption,
    MatButton,
    MatCheckbox,
  ],
  templateUrl: './add-data.html',
  styleUrl: './add-data.scss',
})
export class AddData {
  private fb = inject(FormBuilder);
  public store = inject(Store);
  private backend = inject(Backend);
  public signupForm!: FormGroup;
  private destroyRef = inject(DestroyRef);
  protected maxDate: Date = new Date();

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      birthdate: ['', Validators.required],
      courseId: ['', Validators.required],
      newsletter: [false],
      email: ['', Validators.email],
    });

    const newsletterControl = this.signupForm.get('newsletter');
    const emailControl = this.signupForm.get('email');

    newsletterControl?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((isSubscribed: boolean) => {
        if (isSubscribed) {
          emailControl?.setValidators([Validators.required, Validators.email]);
        } else {
          emailControl?.setValidators([Validators.email]);
        }
        emailControl?.updateValueAndValidity();
      });
  }

  onSubmit(formDirective: FormGroupDirective) {
    if (this.signupForm.valid) {
      this.backend.addRegistration(this.signupForm.value);
      formDirective.resetForm();
    }
  }

  protected readonly name = name;
}
