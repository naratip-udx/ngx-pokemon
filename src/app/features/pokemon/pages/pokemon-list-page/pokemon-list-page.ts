import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { CardListItem } from '@features/pokemon/components/card-list-item/card-list-item';
import { SearchModel } from '@features/pokemon/pokemon.models';
import { PokemonStore } from '@features/pokemon/store/pokemon.store';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSpaceModule } from 'ng-zorro-antd/space';

@Component({
  selector: 'app-pokemon-list-page',
  standalone: true,
  imports: [
    FormField,
    TitleCasePipe,
    NzSpaceModule,
    NzInputModule,
    NzCardModule,
    NzGridModule,
    CardListItem,
  ],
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

  generateDescription(pokemonName: string): string {
    return this.store.favorites().includes(pokemonName) ? 'Favorite' : '';
  }
}
