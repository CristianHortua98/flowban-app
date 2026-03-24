# AGENTS.md - Flowban App Development Guide

This document provides guidelines for agentic coding agents working on the Flowban Angular application.

## Project Overview

Flowban is a Kanban-style project management application built with Angular 19 using standalone components, signals for state management, and feature-based folder structure.

## Build/Lint/Test Commands

```bash
npm run start      # Dev server (http://localhost:4200)
npm run build      # Production build
npm run watch      # Watch mode (development)
npm run test       # Run tests (Karma + Jasmine)
ng test --include="**/filename.spec.ts"  # Run single test file
```

Note: No lint command. TypeScript: `strict: false`, but `strictInjectionParameters` and `strictTemplates` are true.

## Code Style Guidelines

### General Conventions

- **Indentation**: 2 spaces (enforced by .editorconfig)
- **Quotes**: Single quotes for TypeScript
- **Line endings**: LF (Unix-style)
- **Final newline**: Required
- **Trailing whitespace**: Trimmed

### File Naming

- Components: `kebab-case.component.ts` (e.g., `task-item.component.ts`)
- Services: `PascalCase.service.ts` (e.g., `task.service.ts`)
- Interfaces: `PascalCase.interface.ts` (e.g., `Task.interface.ts`)
- Guards/Validators: `kebab-case.*.ts`

### TypeScript Configuration

- Avoid `any` type when possible
- Use interfaces for data models
- Enable strict templates (`strictTemplates: true`)

### Angular Patterns

#### Standalone Components

```typescript
@Component({
  selector: 'board-task-item',
  standalone: true,
  imports: [CdkDrag, CommonModule],
  templateUrl: './task-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskItemComponent {
  task = input.required<Task>();
}
```

#### Signals for State Management

```typescript
// Service
private _authStatus = signal<AuthStatus>('checking');
authStatus = computed<AuthStatus>(() => this._authStatus());

// Component
hasError = signal(false);
```

#### Dependency Injection

```typescript
export class TaskService {
  private http = inject(HttpClient);
}
```

#### Functional Interceptors

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.token();
  const newReq = req.clone({
    headers: req.headers.append('Authorization', `Bearer ${token}`)
  });
  return next(newReq);
};
```

#### Reactive Forms

```typescript
fb = inject(FormBuilder);
loginForm = this.fb.group({
  username: ['', [Validators.required, Validators.minLength(4)]],
  password: ['', [Validators.required, Validators.minLength(5)]]
});
```

### Import Organization

Order imports: Angular core > Third-party > Application (relative paths)

```typescript
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CdkDrag } from '@angular/cdk/drag-drop';
import { Task } from '../../interfaces/task.interface';
```

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `TaskItemComponent` |
| Services | PascalCase | `TaskService` |
| Interfaces | PascalCase | `Task` |
| Selectors | kebab-case | `board-task-item` |
| Files | kebab-case | `task-item.component.ts` |

### Error Handling

- Use `catchError` from RxJS for observable error handling
- Use NotificationService for user alerts (wraps SweetAlert2)
- Set error signals in components for UI feedback

### Folder Structure

```
src/app/
├── auth/        (guards, interceptors, interfaces, layout, pages, services)
├── board/       (components, interfaces, layouts, pages, services)
├── project/     (components, guards, interfaces, pages, services)
├── shared/      (components, interfaces, services)
├── user/        (components, interfaces, layouts, pages, services, validators)
└── utils/
```

### Routing

- Use lazy loading with `loadChildren`
- Use functional guards with `canMatch`
- Define routes in feature-specific `*.routes.ts` files

### Environment Configuration

- Production: `environment.ts`
- Development: `environment.development.ts`
- Configure API base URL in environment files

### CSS/Styling

- Tailwind CSS v4 with DaisyUI
- Custom styles in `src/styles.css`
- Component-specific styles in `{component}.component.css`

### Testing

- Framework: Karma + Jasmine (configured, no tests currently exist)
- Test file pattern: `*.spec.ts`
- Run single test: `ng test --include="**/filename.spec.ts"`