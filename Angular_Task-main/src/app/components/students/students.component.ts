import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { DepartmentService } from '../../services/department.service';
import { Student, CreateStudent, UpdateStudent } from '../../models/student.model';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Students</h1>
          <p>Manage all registered students</p>
        </div>
        <button class="btn-add" (click)="openAdd()">Add Student</button>
      </div>

      <div class="table-card">
        <div class="table-toolbar">
          <div class="search-box">
            <input type="text" [(ngModel)]="searchTerm" (input)="filterStudents()" placeholder="Search students..." />
          </div>
          <span class="record-count">{{ filtered.length }} students</span>
        </div>

        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Address</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let s of filtered">
                <td>
                  <span class="name-text">{{ s.fullName }}</span>
                </td>
                <td class="email-cell">{{ s.email }}</td>
                <td><span class="badge">{{ s.age }}</span></td>
                <td>{{ s.address }}</td>
                <td><span class="badge">{{ s.departmentName }}</span></td>
                <td>
                  <div class="action-btns">
                    <button class="btn-text edit" (click)="openEdit(s)">Edit</button>
                    <button class="btn-text delete" (click)="deleteStudent(s.id)">Delete</button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="filtered.length === 0">
                <td colspan="6" class="empty-state">No students found</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{ editingId ? 'Edit Student' : 'Add New Student' }}</h3>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>

        <div class="error-box" *ngIf="modalError">{{ modalError }}</div>

        <form (ngSubmit)="onSubmit()" class="modal-form">
          <div class="form-row">
            <div class="form-group">
              <label>First Name</label>
              <input type="text" [(ngModel)]="form.st_Fname" name="fname" required />
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input type="text" [(ngModel)]="form.st_Lname" name="lname" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Age</label>
              <input type="number" [(ngModel)]="form.st_Age" name="age" required />
            </div>
            <div class="form-group">
              <label>Department</label>
              <select [(ngModel)]="form.departmentId" name="dept" required>
                <option [ngValue]="0" disabled>Select department</option>
                <option *ngFor="let d of departments" [ngValue]="d.id">{{ d.name }}</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Address</label>
            <input type="text" [(ngModel)]="form.st_Address" name="address" required />
          </div>
          <div class="form-row" *ngIf="!editingId">
            <div class="form-group">
              <label>Email</label>
              <input type="email" [(ngModel)]="form.email" name="email" required />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" [(ngModel)]="form.password" name="password" required />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-cancel" (click)="closeModal()">Cancel</button>
            <button type="submit" class="btn-submit" [disabled]="submitting">
              {{ submitting ? 'Saving...' : (editingId ? 'Update' : 'Create') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1200px; margin: 0 auto; padding-top: 20px; }
    .page { max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; }
    .page-header h1 { font-size: 28px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 4px 0; }
    .page-header p { color: #6b7280; font-size: 14px; margin: 0; }
    .btn-add { padding: 10px 18px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); transition: all 0.3s ease; }
    .btn-add:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4); }
    
    .table-card { background: white; border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); }
    .table-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 18px 24px; border-bottom: 1px solid #e9d5ff; }
    .search-box input { height: 40px; padding: 0 14px; border-radius: 8px; border: 1px solid #e9d5ff; min-width: 260px; font-size: 14px; background: white; transition: all 0.3s ease; }
    .search-box input:focus { outline: none; border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1); }
    .record-count { font-size: 13px; color: #7c3aed; font-weight: 600; }
    
    .table-wrapper { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 14px 20px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #7c3aed; border-bottom: 2px solid #e9d5ff; background: linear-gradient(135deg, rgba(124, 58, 237, 0.03) 0%, rgba(168, 85, 247, 0.02) 100%); }
    td { padding: 14px 20px; font-size: 14px; color: #1f2937; border-bottom: 1px solid #e9d5ff; }
    tr:last-child td { border-bottom: none; }
    .name-text { font-weight: 700; color: #1f2937; }
    .email-cell { color: #6b7280; }
    .badge { padding: 6px 10px; border-radius: 6px; font-size: 12px; border: 1px solid #e9d5ff; background: linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, rgba(168, 85, 247, 0.04) 100%); color: #7c3aed; font-weight: 600; }
    
    .action-btns { display: flex; gap: 12px; }
    .btn-text { background: none; border: none; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0; transition: all 0.2s ease; }
    .btn-text.edit { color: #7c3aed; }
    .btn-text.delete { color: #ef4444; }
    .btn-text:hover { opacity: 0.7; text-decoration: underline; }
    .empty-state { text-align: center; padding: 40px !important; color: #6b7280; }

    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { background: white; border-radius: 12px; width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; border: 1px solid rgba(124, 58, 237, 0.1); box-shadow: 0 12px 32px rgba(124, 58, 237, 0.15); }
    .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 24px; border-bottom: 1px solid #e9d5ff; }
    .modal-header h3 { font-size: 18px; font-weight: 800; color: #1f2937; margin: 0; }
    .btn-close { background: none; border: none; font-size: 20px; cursor: pointer; color: #6b7280; transition: all 0.2s ease; }
    .btn-close:hover { color: #7c3aed; }
    
    .error-box { margin: 16px 24px 0; padding: 12px; border-radius: 8px; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); border: 1px solid #fca5a5; color: #991b1b; font-size: 13px; }
    .modal-form { padding: 24px; display: flex; flex-direction: column; gap: 18px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group label { display: block; font-size: 13px; font-weight: 700; color: #374151; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
    .modal-form input, .modal-form select { width: 100%; height: 40px; padding: 0 12px; border-radius: 8px; border: 1px solid #e9d5ff; background: white; font-size: 14px; box-sizing: border-box; transition: all 0.3s ease; color: #1f2937; }
    .modal-form input:focus, .modal-form select:focus { outline: none; border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1); }
    .modal-footer { display: flex; justify-content: flex-end; gap: 12px; margin-top: 8px; }
    .btn-cancel { padding: 10px 18px; border-radius: 8px; border: 1px solid #e9d5ff; background: white; color: #7c3aed; font-weight: 700; cursor: pointer; font-size: 14px; transition: all 0.2s ease; }
    .btn-cancel:hover { border-color: #7c3aed; background: rgba(124, 58, 237, 0.05); }
    .btn-submit { padding: 10px 18px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-weight: 700; cursor: pointer; font-size: 14px; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); }
    .btn-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  filtered: Student[] = [];
  departments: Department[] = [];
  searchTerm = '';
  showModal = false;
  editingId: number | null = null;
  modalError = '';
  submitting = false;

  form: any = { st_Fname: '', st_Lname: '', st_Address: '', st_Age: 20, departmentId: 0, email: '', password: '' };

  constructor(private studentService: StudentService, private departmentService: DepartmentService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadStudents();
    this.departmentService.getAll(1, 100).subscribe({
      next: res => { this.departments = res.data; this.cdr.detectChanges(); },
      error: err => { console.error('Failed to load departments', err); }
    });
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe({
      next: data => {
        this.students = Array.isArray(data) ? data : (data as any).data ?? [];
        this.filterStudents();
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load students', err); }
    });
  }

  filterStudents(): void {
    const term = this.searchTerm.toLowerCase();
    this.filtered = this.students.filter(s =>
      s.fullName?.toLowerCase().includes(term) ||
      s.email?.toLowerCase().includes(term) ||
      s.departmentName?.toLowerCase().includes(term)
    );
  }

  getInitials(name: string): string {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || '??';
  }

  openAdd(): void {
    this.editingId = null;
    this.form = { st_Fname: '', st_Lname: '', st_Address: '', st_Age: 20, departmentId: 0, email: '', password: '' };
    this.modalError = '';
    this.showModal = true;
  }

  openEdit(s: Student): void {
    this.editingId = s.id;
    const names = s.fullName.split(' ');
    this.form = {
      st_Fname: names[0] || '',
      st_Lname: names.slice(1).join(' ') || '',
      st_Address: s.address,
      st_Age: s.age,
      departmentId: s.departmentId,
      email: '', password: ''
    };
    this.modalError = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.cdr.detectChanges();
  }

  onSubmit(): void {
    this.modalError = '';
    this.submitting = true;

    if (this.editingId) {
      const dto: UpdateStudent = {
        st_Fname: this.form.st_Fname,
        st_Lname: this.form.st_Lname,
        st_Address: this.form.st_Address,
        st_Age: this.form.st_Age,
        departmentId: this.form.departmentId
      };
      this.studentService.update(this.editingId, dto).subscribe({
        next: () => { this.submitting = false; this.closeModal(); this.loadStudents(); },
        error: (err) => { this.submitting = false; this.modalError = err.error?.message || 'Update failed'; this.cdr.detectChanges(); }
      });
    } else {
      const dto: CreateStudent = { ...this.form };
      this.studentService.create(dto).subscribe({
        next: () => { this.submitting = false; this.closeModal(); this.loadStudents(); },
        error: (err) => {
          this.submitting = false;
          if (err.error?.errors) {
            this.modalError = Array.isArray(err.error.errors) ? err.error.errors.join(', ') : JSON.stringify(err.error.errors);
          } else {
            this.modalError = err.error?.message || 'Creation failed';
          }
          this.cdr.detectChanges();
        }
      });
    }
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.delete(id).subscribe(() => this.loadStudents());
    }
  }
}
