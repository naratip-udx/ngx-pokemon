import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PokemonStore } from '../../state/pokemon.store';

@Component({
  selector: 'app-pokemon-detail-page',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pokemon-detail-page.html',
})
export class PokemonDetailPage {
  store = inject(PokemonStore);
  protected readonly route = inject(ActivatedRoute);

  constructor() {
    effect(() => {
      const name = this.route.snapshot.params['name'];
      this.store.loadDetail(name);
    });
  }
}
