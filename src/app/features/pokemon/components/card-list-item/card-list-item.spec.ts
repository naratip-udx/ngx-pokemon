import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CardListItem } from './card-list-item';

describe('CardListItem', () => {
  let fixture: ComponentFixture<CardListItem>;
  let component: CardListItem;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardListItem],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CardListItem);
    component = fixture.componentInstance;
  });

  function renderWithInputs(
    label = 'pikachu',
    url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
    description = 'Electric mouse',
  ) {
    fixture.componentRef.setInput('label', label);
    fixture.componentRef.setInput('url', url);
    fixture.componentRef.setInput('description', description);
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title-cased label and description', () => {
    renderWithInputs();

    const nativeElement = fixture.nativeElement as HTMLElement;

    expect(nativeElement.textContent).toContain('Pikachu');
    expect(nativeElement.textContent).toContain('Electric mouse');
  });

  it('should render a router link to pokemon detail page', () => {
    renderWithInputs();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(anchor).toBeTruthy();
    expect(anchor.getAttribute('href')).toContain('/pokemon/pikachu');
  });

  it('should render the avatar container', () => {
    renderWithInputs();

    const avatar = fixture.nativeElement.querySelector('nz-avatar');

    expect(avatar).toBeTruthy();
  });
});
