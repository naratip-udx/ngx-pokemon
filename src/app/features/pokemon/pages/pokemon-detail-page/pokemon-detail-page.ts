import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PokemonStore } from '../../store/pokemon.store';
import { map } from 'rxjs';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-detail-page',
  standalone: true,
  imports: [TitleCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pokemon-detail-page.html',
})
export class PokemonDetailPage {
  readonly store = inject(PokemonStore);
  protected readonly route = inject(ActivatedRoute);

  constructor() {
    this.store.loadDetail(this.route.paramMap.pipe(map((params) => params.get('name') || '')));
  }
}
