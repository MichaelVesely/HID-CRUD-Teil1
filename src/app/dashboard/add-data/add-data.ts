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
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-add-data',
  providers: [provideNativeDateAdapter(), { provide: MAT_DATE_LOCALE, useValue: 'de-AT' }],
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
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
  protected minDate: Date = new Date(1900, 0, 1);
  protected maxDate: Date = new Date();

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      birthdate: ['', Validators.required],
      courseId: ['', Validators.required],
      newsletter: [false],
      email: [''],
    });

    const newsletterControl = this.signupForm.get('newsletter');
    const emailControl = this.signupForm.get('email');

    newsletterControl?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((isSubscribed: boolean) => {
        if (isSubscribed) {
          emailControl?.setValidators([Validators.required, Validators.email]);
        } else {
          emailControl?.clearValidators();
          emailControl?.reset('');
        }
        emailControl?.updateValueAndValidity();
      });
  }

  onSubmit(formDirective: FormGroupDirective) {
    if (this.signupForm.valid) {
      this.backend.addRegistration(this.signupForm.value);
      formDirective.resetForm({ newsletter: false });
    }
  }
}
