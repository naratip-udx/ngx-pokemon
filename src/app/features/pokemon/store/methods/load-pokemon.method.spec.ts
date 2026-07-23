import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import { TestBed } from '@angular/core/testing';
import type { PokemonListItem } from '../../pokemon.models';
import type { PokemonStoreContext } from '../pokemon.store';
import { createLoadPokemonMethod } from './load-pokemon.method';

describe('createLoadPokemonMethod', () => {
  const mockPokemonList: PokemonListItem[] = [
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
  ];

  it('should set loading true then patch pokemon list on success', () => {
    const patch = vi.fn();
    const service = {
      getPokemonList: vi.fn(() => of(mockPokemonList)),
    };

    TestBed.runInInjectionContext(() => {
      const loadPokemon = createLoadPokemonMethod({
        service: service as any,
        patch: patch as PokemonStoreContext['patch'],
      });

      loadPokemon();
    });

    expect(service.getPokemonList).toHaveBeenCalledTimes(1);
    expect(patch).toHaveBeenNthCalledWith(1, { loading: true });
    expect(patch).toHaveBeenNthCalledWith(2, {
      loading: false,
      pokemonList: mockPokemonList,
    });
  });

  it('should set loading false and log error on failure', () => {
    const error = new Error('request failed');
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const patch = vi.fn();
    const service = {
      getPokemonList: vi.fn(() => throwError(() => error)),
    };

    TestBed.runInInjectionContext(() => {
      const loadPokemon = createLoadPokemonMethod({
        service: service as any,
        patch: patch as PokemonStoreContext['patch'],
      });

      loadPokemon();
    });

    expect(service.getPokemonList).toHaveBeenCalledTimes(1);
    expect(patch).toHaveBeenNthCalledWith(1, { loading: true });
    expect(consoleErrorSpy).toHaveBeenCalledWith(error);
    expect(patch).toHaveBeenNthCalledWith(2, { loading: false });

    consoleErrorSpy.mockRestore();
  });
});
