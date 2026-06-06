import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { ColumnContainer } from './column-container';
import { Tasks } from '../../services/tasks';

/**
 * ColumnContainer is a drop zone for reordering board columns.
 * These tests mock Tasks so we can check drag-and-drop without HTTP calls.
 */
describe('ColumnContainer', () => {
  let component: ColumnContainer;
  let fixture: ComponentFixture<ColumnContainer>;
  let tasksService: {
    movingColumn: { name: string; columnId: number };
    updateColumn: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    tasksService = {
      movingColumn: { name: '', columnId: 0 },
      updateColumn: vi.fn().mockReturnValue(of({ id: 1, name: 'To Do', position: 0 })),
    };

    await TestBed.configureTestingModule({
      imports: [ColumnContainer],
      providers: [{ provide: Tasks, useValue: tasksService }],
    }).compileComponents();

    fixture = TestBed.createComponent(ColumnContainer);
    component = fixture.componentInstance;
    component.position = 2;
    component.columnName = 'Done';
    await fixture.whenStable();
  });

  it('creates the component', () => {
    expect(component).toBeTruthy();
  });

  it('calls updateColumn when a column header is dropped', () => {
    tasksService.movingColumn = { name: 'To Do', columnId: 5 };

    const target = document.createElement('p');
    const event = {
      preventDefault: vi.fn(),
      target,
    } as unknown as DragEvent;

    component.onDragDrop(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(tasksService.updateColumn).toHaveBeenCalledWith(
      { name: 'To Do', position: 2 },
      5,
    );
  });

  it('skips updateColumn when no column id was stored on drag start', () => {
    tasksService.movingColumn = { name: 'To Do', columnId: 0 };

    const target = document.createElement('p');
    const event = {
      preventDefault: vi.fn(),
      target,
    } as unknown as DragEvent;

    component.onDragDrop(event);

    expect(tasksService.updateColumn).not.toHaveBeenCalled();
  });

});
