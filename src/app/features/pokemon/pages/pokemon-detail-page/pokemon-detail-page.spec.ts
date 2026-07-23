import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Pokemon } from '@features/pokemon/pokemon.models';
import { PokemonStore } from '@features/pokemon/store/pokemon.store';
import { PokemonDetailPage } from './pokemon-detail-page';

describe('PokemonDetailPage', () => {
  const mockStore = {
    loadDetail: vi.fn<(name: string) => void>(),
    toggleFavorite: vi.fn<(name: string) => void>(),
    favorites: signal<string[]>([]),
    loading: signal(false),
    selectedPokemon: signal<Pokemon | null>(null),
  };

  beforeEach(async () => {
    mockStore.loadDetail.mockReset();
    mockStore.toggleFavorite.mockReset();
    mockStore.favorites.set([]);

    await TestBed.configureTestingModule({
      imports: [PokemonDetailPage],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ name: 'pikachu' })),
          },
        },
        {
          provide: PokemonStore,
          useValue: mockStore,
        },
      ],
    }).compileComponents();
  });

  it('should create component', () => {
    const fixture = TestBed.createComponent(PokemonDetailPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should call loadDetail with route name in constructor', () => {
    TestBed.createComponent(PokemonDetailPage);
    expect(mockStore.loadDetail).toHaveBeenCalledWith('pikachu');
    expect(mockStore.loadDetail).toHaveBeenCalledTimes(1);
  });

  it('should set isLiked true on ngOnInit when name exists in favorites', () => {
    mockStore.favorites.set(['pikachu']);
    const fixture = TestBed.createComponent(PokemonDetailPage);
    const component = fixture.componentInstance;

    component.ngOnInit();

    expect(component.isLiked()).toBe(true);
  });

  it('should set isLiked false on ngOnInit when name does not exist in favorites', () => {
    mockStore.favorites.set(['bulbasaur']);
    const fixture = TestBed.createComponent(PokemonDetailPage);
    const component = fixture.componentInstance;

    component.ngOnInit();

    expect(component.isLiked()).toBe(false);
  });

  it('should toggle like state and call toggleFavorite', () => {
    const fixture = TestBed.createComponent(PokemonDetailPage);
    const component = fixture.componentInstance;

    expect(component.isLiked()).toBe(false);

    component.toggleLike('pikachu');
    expect(component.isLiked()).toBe(true);
    expect(mockStore.toggleFavorite).toHaveBeenCalledWith('pikachu');

    component.toggleLike('pikachu');
    expect(component.isLiked()).toBe(false);
    expect(mockStore.toggleFavorite).toHaveBeenCalledTimes(2);
  });

  it('should format display types', () => {
    const fixture = TestBed.createComponent(PokemonDetailPage);
    const component = fixture.componentInstance;

    const pokemon = {
      types: [{ type: { name: 'electric' } }, { type: { name: 'steel' } }],
      abilities: [],
    } as unknown as Pokemon;

    expect(component.getDisplayTypes(pokemon)).toBe('electric, steel');
  });

  it('should format display abilities', () => {
    const fixture = TestBed.createComponent(PokemonDetailPage);
    const component = fixture.componentInstance;

    const pokemon = {
      types: [],
      abilities: [{ ability: { name: 'static' } }, { ability: { name: 'lightning-rod' } }],
    } as unknown as Pokemon;

    expect(component.getDisplayAbilities(pokemon)).toBe('static, lightning-rod');
  });
});
