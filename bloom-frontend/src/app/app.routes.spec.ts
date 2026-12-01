import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('app routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create();
  });

  function heading() {
    return harness.routeNativeElement?.querySelector('h1')?.textContent?.trim();
  }

  it('redirects the empty path to /calendar', async () => {
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/calendar');
    expect(heading()).toBe('Calendar');
  });

  it.each([
    ['/calendar', 'Calendar'],
    ['/workouts', 'Workouts'],
    ['/measurements', 'Measurements'],
    ['/plans', 'Plans'],
  ])('renders the %s page', async (url, title) => {
    await harness.navigateByUrl(url);
    expect(heading()).toBe(title);
  });

  it('renders NotFound for an unknown path', async () => {
    await harness.navigateByUrl('/does-not-exist');
    expect(heading()).toBe('Page not found');
  });
});
