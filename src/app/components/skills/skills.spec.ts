import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show frontend skills first and group the remaining technologies', () => {
    fixture.detectChanges();

    const frontendNames = Array.from(
      fixture.nativeElement.querySelectorAll('.frontend-card > span'),
    ).map((element: HTMLSpanElement) => element.textContent?.trim());
    const categoryNames = Array.from(
      fixture.nativeElement.querySelectorAll('.skill-category h3'),
    ).map((element: HTMLHeadingElement) => element.textContent?.trim());
    const categorySkills = Array.from(
      fixture.nativeElement.querySelectorAll('.category-card > span'),
    ).map((element: HTMLSpanElement) => element.textContent?.trim());

    expect(frontendNames).toEqual([
      'Angular',
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'HTML5',
      'CSS3 / SCSS',
      'React Native',
    ]);
    expect(categoryNames).toEqual(['Back-end', 'Banco de dados', 'Ferramentas']);
    expect(categorySkills).toEqual([
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'SQL',
      'Git',
      'GitHub',
      'VS Code',
    ]);
  });
});
