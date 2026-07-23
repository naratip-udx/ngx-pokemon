import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { firstValueFrom } from 'rxjs';
import { PokemonApi } from './pokemon-api';

describe('PokemonApi', () => {
  let service: PokemonApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PokemonApi, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(PokemonApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch pokemon list and map imgUrl from pokemon url', () => {
    const mockResponse = {
      results: [
        { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
      ],
    };

    let actual: any[] | undefined;

    service.getPokemonList().subscribe((res) => {
      actual = res;
    });

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon?limit=24');
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);

    expect(actual).toEqual([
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
  });

  it('should fetch pokemon detail by name', () => {
    const mockPokemon = {
      id: 25,
      name: 'pikachu',
      height: 4,
      weight: 60,
      sprites: {
        front_default: 'front.png',
        other: {
          dream_world: { front_default: 'dream.png' },
          '': { front_default: 'fallback.png' },
        },
      },
      types: [{ slot: 1, type: { name: 'electric' } }],
      abilities: [{ ability: { name: 'static' } }],
    };

    let actual: any;

    service.getPokemon('pikachu').subscribe((res) => {
      actual = res;
    });

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/pikachu');
    expect(req.request.method).toBe('GET');

    req.flush(mockPokemon);

    expect(actual).toEqual(mockPokemon);
  });

  it('should propagate 404 when pokemon detail is not found', async () => {
    const promise = firstValueFrom(service.getPokemon('unknown'));

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/unknown');
    expect(req.request.method).toBe('GET');

    req.flush({ message: 'Pokemon not found' }, { status: 404, statusText: 'Not Found' });

    await expect(promise).rejects.toMatchObject({
      status: 404,
      statusText: 'Not Found',
      error: { message: 'Pokemon not found' },
    });
  });

  it('should propagate 500 when pokemon list request fails', async () => {
    const promise = firstValueFrom(service.getPokemonList());

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon?limit=24');
    expect(req.request.method).toBe('GET');

    req.flush({ message: 'Internal server error' }, { status: 500, statusText: 'Server Error' });

    await expect(promise).rejects.toMatchObject({
      status: 500,
      statusText: 'Server Error',
      error: { message: 'Internal server error' },
    });
  });
});
