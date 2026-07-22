import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Pokemon } from '@features/pokemon/pokemon.models';
import { PokemonStore } from '@features/pokemon/store/pokemon.store';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { map } from 'rxjs';

@Component({
  selector: 'app-pokemon-detail-page',
  standalone: true,
  imports: [
    TitleCasePipe,
    NzButtonModule,
    NzIconModule,
    NzCardModule,
    NzDescriptionsModule,
    DecimalPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pokemon-detail-page.html',
  styleUrl: './pokemon-detail-page.scss',
})
export class PokemonDetailPage implements OnInit {
  readonly store = inject(PokemonStore);
  protected readonly route = inject(ActivatedRoute);

  isLiked = signal(false);

  name = toSignal(this.route.paramMap.pipe(map((params) => params.get('name') ?? '')), {
    initialValue: '',
  });

  constructor() {
    this.store.loadDetail(this.name());
  }

  ngOnInit(): void {
    this.isLiked.set(this.store.favorites().includes(this.name()));
  }

  toggleLike(pokemonName: string) {
    this.isLiked.set(!this.isLiked());
    this.store.toggleFavorite(pokemonName);
  }

  getDisplayTypes(pokemon: Pokemon): string {
    return pokemon.types.map((t: any) => t.type.name).join(', ');
  }

  getDisplayAbilities(pokemon: Pokemon): string {
    return pokemon.abilities.map((a: any) => a.ability.name).join(', ');
  }
}
