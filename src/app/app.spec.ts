import { TestBed } from '@angular/core/testing';
import { App } from './app';
import {GameService} from './game.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('shows faction selection before the game starts', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-faction-selection h1')?.textContent).toContain('Wähle deine Fraktion');
    expect(compiled.querySelector('app-board')).toBeNull();
  });

  it('starts the game with the selected faction', async () => {
    const fixture = TestBed.createComponent(App);
    const game = TestBed.inject(GameService);
    const initialPlayer = game.player;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.faction-card')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.start-button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-faction-selection')).toBeNull();
    expect(compiled.querySelector('app-board')).not.toBeNull();
    expect(game.player).not.toBe(initialPlayer);
    expect(game.player.getMoney()).toBe(10);
  });
});
