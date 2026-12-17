import {TestBed} from '@angular/core/testing';
import {Board} from './Board';
import {GameService} from '../game.service';
import {BuildingService} from '../building.service';
import {House} from '../buildings/House';

describe('Board', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Board],
    }).compileComponents();
  });

  it('stores placed buildings on the active faction', () => {
    const game = TestBed.inject(GameService);
    const buildings = TestBed.inject(BuildingService);

    buildings.selectBuilding('house');
    buildings.placeBuilding(0, 0);

    expect(game.player.buildings()).toHaveLength(1);
    expect(game.player.buildings()[0]).toBeInstanceOf(House);
  });

  it('rerenders a tile when the active faction building list changes', async () => {
    const fixture = TestBed.createComponent(Board);
    const game = TestBed.inject(GameService);
    fixture.detectChanges();

    const tileImage = fixture.nativeElement.querySelector('.tile img') as HTMLImageElement;
    const grassImage = tileImage.getAttribute('src');
    game.player.addBuilding(new House(0, 0));
    await fixture.whenStable();

    expect(tileImage.getAttribute('src')).not.toBe(grassImage);
  });
});