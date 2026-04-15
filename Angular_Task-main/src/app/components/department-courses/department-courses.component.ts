import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { CourseService } from '../../services/course.service';
import { Department } from '../../models/department.model';
import { Course, CreateCourse } from '../../models/course.model';

@Component({
  selector: 'app-department-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page">
      <a routerLink="/departments" class="back-link">
        &larr; Back to Departments
      </a>

      <div class="dept-banner" *ngIf="department">
        <div>
          <h1>{{ department.name }}</h1>
          <p>{{ department.description || 'No description' }} &middot; {{ department.location }}</p>
        </div>
      </div>

      <div class="section-header">
        <h2>Courses ({{ courses.length }})</h2>
        <button class="btn-add" (click)="openAdd()">Add Course</button>
      </div>

      <div class="courses-list">
        <div class="course-item" *ngFor="let c of courses">
          <div class="course-item-info">
            <span class="course-item-name">{{ c.name }}</span>
            <span class="course-item-dur">{{ c.duration }} hours</span>
          </div>
          <button class="btn-text delete" (click)="deleteCourse(c.id)">Delete</button>
        </div>
        <div class="empty-state" *ngIf="courses.length === 0">
          No courses in this department yet. Add one!
        </div>
      </div>
    </div>

    <!-- Add Course Modal -->
    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>Add Course to {{ department?.name }}</h3>
          <button class="btn-close" (click)="closeModal()">✕</button>
        </div>
        <form (ngSubmit)="onSubmit()" class="modal-form">
          <div class="form-group">
            <label>Course Name</label>
            <input type="text" [(ngModel)]="form.crs_Name" name="name" required />
          </div>
          <div class="form-group">
            <label>Duration (hours)</label>
            <input type="number" [(ngModel)]="form.crs_Duration" name="duration" required />
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-cancel" (click)="closeModal()">Cancel</button>
            <button type="submit" class="btn-submit" [disabled]="submitting">
              {{ submitting ? 'Adding...' : 'Add Course' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 900px; margin: 0 auto; }
    .back-link { display: inline-block; color: #7c3aed; text-decoration: none; font-size: 14px; font-weight: 700; margin-bottom: 24px; transition: all 0.2s ease; }
    .back-link:hover { color: #6d28d9; text-decoration: underline; }
    
    .dept-banner { padding: 24px; background: linear-gradient(135deg, rgba(124, 58, 237, 0.03) 0%, rgba(168, 85, 247, 0.02) 100%); border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); margin-bottom: 32px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); }
    .dept-banner h1 { font-size: 24px; font-weight: 900; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 8px 0; }
    .dept-banner p { font-size: 14px; color: #6b7280; margin: 0; }
    
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 2px solid #e9d5ff; padding-bottom: 12px; }
    .section-header h2 { font-size: 18px; font-weight: 800; color: #7c3aed; margin: 0; }
    
    .btn-add { padding: 10px 18px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); }
    .btn-add:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4); }
    
    .courses-list { display: flex; flex-direction: column; gap: 8px; }
    .course-item { display: flex; align-items: center; justify-content: space-between; padding: 16px; background: white; border-radius: 10px; border: 1px solid rgba(124, 58, 237, 0.1); transition: all 0.3s ease; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.05); }
    .course-item:hover { box-shadow: 0 8px 20px rgba(124, 58, 237, 0.1); border-color: rgba(124, 58, 237, 0.15); }
    
    .course-item-info { display: flex; flex-direction: column; gap: 4px; }
    .course-item-name { font-weight: 800; font-size: 16px; color: #1f2937; }
    .course-item-dur { font-size: 13px; color: #7c3aed; font-weight: 600; }
    
    .btn-text { background: none; border: none; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0; transition: all 0.2s ease; }
    .btn-text.delete { color: #ef4444; }
    .btn-text:hover { text-decoration: underline; opacity: 0.8; }
    
    .empty-state { padding: 40px; text-align: center; color: #6b7280; background: white; border-radius: 10px; border: 2px dashed #e9d5ff; }

    .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal { background: white; border-radius: 12px; width: 100%; max-width: 440px; border: 1px solid rgba(124, 58, 237, 0.1); box-shadow: 0 20px 40px rgba(124, 58, 237, 0.15); }
    .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 2px solid #e9d5ff; }
    .modal-header h3 { font-size: 18px; font-weight: 800; margin: 0; color: #7c3aed; }
    .btn-close { background: none; border: none; font-size: 16px; cursor: pointer; color: #7c3aed; font-weight: 700; transition: all 0.2s ease; }
    .btn-close:hover { color: #6d28d9; }
    
    .modal-form { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }
    .form-group label { display: block; font-size: 13px; font-weight: 700; color: #7c3aed; margin-bottom: 6px; text-transform: uppercase; }
    .modal-form input { width: 100%; height: 40px; padding: 0 12px; border-radius: 8px; border: 1px solid rgba(124, 58, 237, 0.2); background: #faf8ff; font-size: 14px; box-sizing: border-box; color: #1f2937; transition: all 0.2s ease; }
    .modal-form input:focus { outline: none; border-color: #7c3aed; background: white; box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1); }
    
    .modal-footer { display: flex; justify-content: flex-end; gap: 12px; margin-top: 8px; }
    .btn-cancel { padding: 10px 18px; border-radius: 8px; border: 1px solid rgba(124, 58, 237, 0.2); background: white; color: #7c3aed; font-weight: 700; cursor: pointer; font-size: 14px; transition: all 0.2s ease; }
    .btn-cancel:hover { background: rgba(124, 58, 237, 0.05); }
    .btn-submit { padding: 10px 18px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-weight: 700; cursor: pointer; font-size: 14px; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); }
    .btn-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class DepartmentCoursesComponent implements OnInit {
  departmentId: number = 0;
  department: Department | null = null;
  courses: Course[] = [];
  showModal = false;
  submitting = false;
  form: any = { crs_Name: '', crs_Duration: 30 };

  constructor(
    private route: ActivatedRoute,
    private departmentService: DepartmentService,
    private courseService: CourseService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.departmentId = +this.route.snapshot.paramMap.get('id')!;
    this.departmentService.getById(this.departmentId).subscribe({
      next: d => { this.department = d; this.cdr.detectChanges(); },
      error: err => { console.error('Failed to load department', err); }
    });
    this.loadCourses();
  }

  loadCourses(): void {
    this.departmentService.getCourses(this.departmentId).subscribe({
      next: data => {
        this.courses = Array.isArray(data) ? data : (data as any).data ?? [];
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load courses', err); }
    });
  }

  openAdd(): void {
    this.form = { crs_Name: '', crs_Duration: 30 };
    this.showModal = true;
  }

  closeModal(): void { this.showModal = false; this.cdr.detectChanges(); }

  onSubmit(): void {
    this.submitting = true;
    const dto: CreateCourse = {
      crs_Name: this.form.crs_Name,
      crs_Duration: this.form.crs_Duration,
      departmentId: this.departmentId
    };
    this.courseService.create(dto).subscribe({
      next: () => { this.submitting = false; this.closeModal(); this.loadCourses(); },
      error: () => { this.submitting = false; this.cdr.detectChanges(); }
    });
  }

  deleteCourse(id: number): void {
    if (confirm('Delete this course?')) {
      this.courseService.delete(id).subscribe({
        next: () => this.loadCourses(),
        error: err => { console.error('Failed to delete course', err); }
      });
    }
  }
}
