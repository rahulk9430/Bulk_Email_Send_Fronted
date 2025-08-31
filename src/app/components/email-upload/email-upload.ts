import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { EmailService } from '../../services/email';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-email-upload',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './email-upload.html',
  styleUrl: './email-upload.scss'
})
export class EmailUpload {
  subject: string = '';
  excelFile!: File;
  wordFile!: File;
  loading = false;
  message = '';
  success = false;

  constructor(
    private emailService: EmailService,
    private cdr: ChangeDetectorRef,
    private snackBar: MatSnackBar
  ) {}

  onExcelSelected(event: any) {
    this.excelFile = event.target.files[0];
  }

  onWordSelected(event: any) {
    this.wordFile = event.target.files[0];
  }

 onSubmit() {
  if (!this.excelFile || !this.wordFile || !this.subject) {
    this.message = "⚠️ Please fill all fields.";
    this.success = false;
    return;
  }

  this.loading = true;
  const formData = new FormData();
  formData.append('excelFile', this.excelFile);
  formData.append('wordFile', this.wordFile);
  formData.append('subject', this.subject);

  this.emailService.sendEmails(formData).subscribe({
    next: (res) => {
      this.message = res;
      this.success = true;
      // 👇 detectChanges हटाकर setTimeout लगाया
      setTimeout(() => {
        this.loading = false;
      });
      this.snackBar.open("✅ Successfully sent!", "Close", { duration: 3000 });
    },
    error: () => {
      this.message = "❌ Failed to send emails.";
      this.success = false;
      setTimeout(() => {
        this.loading = false;
      });
      this.snackBar.open("❌ Failed to send emails", "Close", { duration: 3000 });
    }
  });
}

}
