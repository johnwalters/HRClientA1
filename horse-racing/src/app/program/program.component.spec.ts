import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { RaceService } from '../race.service';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramComponent } from './program.component';
import { OddsMethod } from '../oddsMethod';
import { FormsModule } from '@angular/forms';
import { OddsManager } from '../oddsManager';

describe('ProgramComponent', () => {
  let component: ProgramComponent;
  let fixture: ComponentFixture<ProgramComponent>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      declarations: [ ProgramComponent ],
      imports: [ FormsModule ],
      providers: [{ provide: ActivatedRoute, useValue: { params: of({ track: 'DMR', date: '07-20-19', number: 1 }) } }]
    })
    .compileComponents();
  });

  beforeEach(() => {
    const savedRace = RaceService.createRace('DMR', '07-20-19', 1);
    savedRace.time = '18:00';
    TestBed.inject(RaceService).setRace(savedRace);
    fixture = TestBed.createComponent(ProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('oddsMethod should pick favorite', async () => {
    const oddsMethod = new OddsMethod();
    const oddsManager = new OddsManager();
    component.initEntries();
    component.incrementOdds(component.race.entries[0], true);
    expect(component.race.entries[0].fiveMinuteOdds.actual).toEqual(5);
    component.race.entries[0].fiveMinuteOdds = oddsManager.getOddsFromActual(5);
    component.race.entries[1].fiveMinuteOdds = oddsManager.getOddsFromActual(4);
    component.race.entries[2].fiveMinuteOdds = oddsManager.getOddsFromActual(6);
    component.race.entries[3].fiveMinuteOdds = oddsManager.getOddsFromActual(3.5);
    component.race.entries[4].fiveMinuteOdds = oddsManager.getOddsFromActual(2.5);
    component.race.entries[5].fiveMinuteOdds = oddsManager.getOddsFromActual(7);
    component.copyOdds();
    component.decrementOdds(component.race.entries[4], false);
    expect(component.race.entries[4].isBet).toBeTruthy();
  });
  it('oddsMethod should pick non-fave when it goes down with fave', async () => {
    const oddsMethod = new OddsMethod();
    const oddsManager = new OddsManager();
    component.initEntries();
    component.incrementOdds(component.race.entries[0], true);
    expect(component.race.entries[0].fiveMinuteOdds.actual).toEqual(5);
    component.race.entries[0].fiveMinuteOdds = oddsManager.getOddsFromActual(5);
    component.race.entries[1].fiveMinuteOdds = oddsManager.getOddsFromActual(4);
    component.race.entries[2].fiveMinuteOdds = oddsManager.getOddsFromActual(6);
    component.race.entries[3].fiveMinuteOdds = oddsManager.getOddsFromActual(3.5);
    component.race.entries[4].fiveMinuteOdds = oddsManager.getOddsFromActual(2.5);
    component.race.entries[5].fiveMinuteOdds = oddsManager.getOddsFromActual(7);
    component.copyOdds();
    component.decrementOdds(component.race.entries[4], false);
    expect(component.race.entries[4].isBet).toBeTruthy();
    component.decrementOdds(component.race.entries[2], false);
    expect(component.race.entries[2].isBet).toBeTruthy();
    expect(component.race.entries[4].isBet).toBeFalsy();
  });
});
