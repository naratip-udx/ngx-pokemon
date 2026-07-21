import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { SearchModel } from '../../pokemon.models';
import { PokemonStore } from '../../store/pokemon.store';

@Component({
  selector: 'app-pokemon-list-page',
  standalone: true,
  imports: [RouterLink, FormField, TitleCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pokemon-list-page.html',
})
export class PokemonListPage {
  readonly store = inject(PokemonStore);

  protected readonly model = signal<SearchModel>({ query: '' });
  protected readonly searchForm = form(this.model);

  constructor() {
    this.store.loadPokemon();
  }

  readonly filteredPokemon = computed(() => {
    const searchTerm = this.searchForm.query().value().toLowerCase();
    return this.store.pokemonList().filter((p) => p.name.includes(searchTerm));
  });
}
