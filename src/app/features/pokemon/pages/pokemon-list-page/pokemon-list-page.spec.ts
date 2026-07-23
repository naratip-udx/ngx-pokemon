import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { PokemonListItem } from '@features/pokemon/pokemon.models';
import { PokemonStore } from '@features/pokemon/store/pokemon.store';
import { PokemonListPage } from './pokemon-list-page';

describe('PokemonListPage', () => {
  const pokemonListSig = signal<PokemonListItem[]>([]);
  const favoritesSig = signal<string[]>([]);
  const searchTermSig = signal('');

  const mockStore = {
    loadPokemon: vi.fn<() => void>(),
    setSearchTerm: vi.fn<(source: unknown) => void>(),
    pokemonList: pokemonListSig,
    favorites: favoritesSig,
    searchTerm: searchTermSig,
    loading: signal(false),
    favoriteCount: () => favoritesSig().length,
  };

  beforeEach(async () => {
    mockStore.loadPokemon.mockReset();
    mockStore.setSearchTerm.mockReset();
    pokemonListSig.set([]);
    favoritesSig.set([]);
    searchTermSig.set('');

    await TestBed.configureTestingModule({
      imports: [PokemonListPage],
      providers: [
        {
          provide: PokemonStore,
          useValue: mockStore,
        },
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(PokemonListPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should call loadPokemon and setSearchTerm in constructor', () => {
    TestBed.createComponent(PokemonListPage);

    expect(mockStore.loadPokemon).toHaveBeenCalledTimes(1);
    expect(mockStore.setSearchTerm).toHaveBeenCalledTimes(1);

    const source = mockStore.setSearchTerm.mock.calls[0]?.[0] as { subscribe?: unknown };
    expect(typeof source?.subscribe).toBe('function');
  });

  it('should initialize search model from store.searchTerm and filter pokemon list', () => {
    searchTermSig.set('pi');
    pokemonListSig.set([
      {
        name: 'pikachu',
        url: 'https://pokeapi.co/api/v2/pokemon/25/',
        imgUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      },
      {
        name: 'bulbasaur',
        url: 'https://pokeapi.co/api/v2/pokemon/1/',
        imgUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      },
    ]);

    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance as unknown as {
      filteredPokemon: () => PokemonListItem[];
    };

    expect(component.filteredPokemon().map((p) => p.name)).toEqual(['pikachu']);
  });

  it('should return Favorite when pokemon name exists in favorites', () => {
    favoritesSig.set(['pikachu']);
    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance;

    expect(component.generateDescription('pikachu')).toBe('Favorite');
  });

  it('should return empty string when pokemon name is not in favorites', () => {
    favoritesSig.set(['bulbasaur']);
    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance;

    expect(component.generateDescription('pikachu')).toBe('');
  });

  it('filteredPokemon should return all items when query is empty', () => {
    pokemonListSig.set([
      { name: 'pikachu', url: 'u1', imgUrl: 'i1' },
      { name: 'bulbasaur', url: 'u2', imgUrl: 'i2' },
    ]);

    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance as any;

    component.model.set({ query: '' });

    expect(component.filteredPokemon().map((p: any) => p.name)).toEqual(['pikachu', 'bulbasaur']);
  });

  it('filteredPokemon should filter by partial query', () => {
    pokemonListSig.set([
      { name: 'pikachu', url: 'u1', imgUrl: 'i1' },
      { name: 'pidgey', url: 'u2', imgUrl: 'i2' },
      { name: 'bulbasaur', url: 'u3', imgUrl: 'i3' },
    ]);

    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance as any;

    component.model.set({ query: 'pi' });

    expect(component.filteredPokemon().map((p: any) => p.name)).toEqual(['pikachu', 'pidgey']);
  });

  it('filteredPokemon should be case-insensitive for query', () => {
    pokemonListSig.set([
      { name: 'pikachu', url: 'u1', imgUrl: 'i1' },
      { name: 'bulbasaur', url: 'u2', imgUrl: 'i2' },
    ]);

    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance as any;

    component.model.set({ query: 'PI' });

    expect(component.filteredPokemon().map((p: any) => p.name)).toEqual(['pikachu']);
  });

  it('filteredPokemon should return empty array when no match', () => {
    pokemonListSig.set([
      { name: 'pikachu', url: 'u1', imgUrl: 'i1' },
      { name: 'bulbasaur', url: 'u2', imgUrl: 'i2' },
    ]);

    const fixture = TestBed.createComponent(PokemonListPage);
    const component = fixture.componentInstance as any;

    component.model.set({ query: 'xyz' });

    expect(component.filteredPokemon()).toEqual([]);
  });
});
