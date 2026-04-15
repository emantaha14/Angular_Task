import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { DepartmentService } from '../../services/department.service';
import { Course, CreateCourse, UpdateCourse } from '../../models/course.model';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Courses</h1>
          <p>Manage all available courses</p>
        </div>
        <button class="btn-add" (click)="openAdd()">Add Course</button>
      </div>

      <div class="courses-grid">
        <div class="course-card" *ngFor="let c of courses">
          <div class="course-top">
            <h3>{{ c.name }}</h3>
            <div class="course-actions">
              <button class="btn-text edit" (click)="openEdit(c)">Edit</button>
              <button class="btn-text delete" (click)="deleteCourse(c.id)">Delete</button>
            </div>
          </div>
          <div class="course-meta">
            <span class="badge duration">{{ c.duration }} hrs</span>
            <span class="badge dept">{{ c.departmentName }}</span>
          </div>
        </div>

        <div class="empty-card" *ngIf="courses.length === 0">
          <span>No courses yet</span>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{ editingId ? 'Edit Course' : 'Add New Course' }}</h3>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>
        <form (ngSubmit)="onSubmit()" class="modal-form">
          <div class="form-group">
            <label>Course Name</label>
            <input type="text" [(ngModel)]="form.crs_Name" name="name" required />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Duration (hours)</label>
              <input type="number" [(ngModel)]="form.crs_Duration" name="duration" required />
            </div>
            <div class="form-group">
              <label>Department</label>
              <select [(ngModel)]="form.departmentId" name="dept" required>
                <option [ngValue]="0" disabled>Select department</option>
                <option *ngFor="let d of departments" [ngValue]="d.id">{{ d.name }}</option>
              </select>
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
    .page { max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; }
    .page-header h1 { font-size: 28px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 4px 0; }
    .page-header p { color: #6b7280; font-size: 14px; margin: 0; }
    .btn-add { padding: 10px 18px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); transition: all 0.3s ease; }
    .btn-add:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4); }
    
    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .course-card { background: white; border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); padding: 24px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); transition: all 0.3s ease; }
    .course-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.12); border-color: rgba(124, 58, 237, 0.2); }
    .course-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
    .course-card h3 { font-size: 16px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0; }
    
    .course-actions { display: flex; gap: 8px; }
    .btn-text { background: none; border: none; font-size: 12px; font-weight: 700; cursor: pointer; padding: 0; transition: all 0.2s ease; }
    .btn-text.edit { color: #7c3aed; }
    .btn-text.delete { color: #ef4444; }
    .btn-text:hover { opacity: 0.7; text-decoration: underline; }
    
    .course-meta { display: flex; gap: 8px; flex-wrap: wrap; }
    .badge { padding: 6px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; border: 1px solid #e9d5ff; background: linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, rgba(168, 85, 247, 0.04) 100%); color: #7c3aed; }
    .empty-card { grid-column: 1 / -1; padding: 40px; text-align: center; color: #6b7280; background: white; border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); }

    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { background: white; border-radius: 12px; width: 100%; max-width: 480px; border: 1px solid rgba(124, 58, 237, 0.1); box-shadow: 0 12px 32px rgba(124, 58, 237, 0.15); }
    .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 24px; border-bottom: 1px solid #e9d5ff; }
    .modal-header h3 { font-size: 18px; font-weight: 800; margin: 0; color: #1f2937; }
    .btn-close { background: none; border: none; font-size: 20px; cursor: pointer; color: #6b7280; transition: all 0.2s ease; }
    .btn-close:hover { color: #7c3aed; }
    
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
    .btn-submit:disabled { opacity: 0.6; }
  `]
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  departments: Department[] = [];
  showModal = false;
  editingId: number | null = null;
  submitting = false;
  form: any = { crs_Name: '', crs_Duration: 30, departmentId: 0 };

  constructor(private courseService: CourseService, private departmentService: DepartmentService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadCourses();
    this.departmentService.getAll(1, 100).subscribe({
      next: res => { this.departments = res.data; this.cdr.detectChanges(); },
      error: err => { console.error('Failed to load departments', err); }
    });
  }

  loadCourses(): void {
    this.courseService.getAll().subscribe({
      next: data => {
        this.courses = Array.isArray(data) ? data : (data as any).data ?? [];
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load courses', err); }
    });
  }

  openAdd(): void {
    this.editingId = null;
    this.form = { crs_Name: '', crs_Duration: 30, departmentId: 0 };
    this.showModal = true;
  }

  openEdit(c: Course): void {
    this.editingId = c.id;
    this.form = { crs_Name: c.name, crs_Duration: c.duration, departmentId: c.departmentId };
    this.showModal = true;
  }

  closeModal(): void { this.showModal = false; this.cdr.detectChanges(); }

  onSubmit(): void {
    this.submitting = true;
    if (this.editingId) {
      this.courseService.update(this.editingId, this.form).subscribe({
        next: () => { this.submitting = false; this.closeModal(); this.loadCourses(); },
        error: () => { this.submitting = false; this.cdr.detectChanges(); }
      });
    } else {
      this.courseService.create(this.form).subscribe({
        next: () => { this.submitting = false; this.closeModal(); this.loadCourses(); },
        error: () => { this.submitting = false; this.cdr.detectChanges(); }
      });
    }
  }

  deleteCourse(id: number): void {
    if (confirm('Delete this course?')) {
      this.courseService.delete(id).subscribe(() => this.loadCourses());
    }
  }
}
