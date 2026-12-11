import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('Horse Racing application', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('opens the race list, adds a race, and renders the saved program', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/races');

    const page: HTMLElement = fixture.nativeElement;
    const button = (label: string): HTMLButtonElement =>
      Array.from(page.querySelectorAll('button')).find(el => el.textContent.trim() === label)!;
    button('Add Race').click();
    await fixture.whenStable();

    const fields = Array.from(page.querySelectorAll<HTMLInputElement>('.modal input'));
    for (const [i, value] of ['DMR', '1', '15', '12-11-26'].entries()) {
      fields[i].value = value;
      fields[i].dispatchEvent(new Event('input', { bubbles: true }));
    }
    await fixture.whenStable();
    button('Add').click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/race/DMR/12-11-26/1');
    expect(page.querySelector('app-program')).not.toBeNull();
    expect(JSON.parse(localStorage.getItem('hr_races')!)).toEqual([
      expect.objectContaining({ track: 'DMR', date: '12-11-26', number: 1 }),
    ]);
  });
});
