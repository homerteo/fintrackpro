import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RuleFormComponentComponent } from './rule-form-component.component';

describe('RuleFormComponentComponent', () => {
  let component: RuleFormComponentComponent;
  let fixture: ComponentFixture<RuleFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RuleFormComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RuleFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
