import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Pokemon, PokemonListItem } from '../pokemon.models';
import { map } from 'rxjs/operators';

@Service()
export class PokemonApi {
  private readonly http = inject(HttpClient);
  private readonly api = 'https://pokeapi.co/api/v2';

  getPokemonList() {
    return this.http.get<PokemonListItem[]>(`${this.api}/pokemon?limit=16`).pipe(
      map((res: any) => res.results)
    );
  }

  getPokemon(name: string) {
    return this.http.get<Pokemon>(`${this.api}/pokemon/${name}`);
  }
}
