import { TitleCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';

@Component({
  selector: 'app-card-list-item',
  imports: [NzCardModule, NzAvatarModule, TitleCasePipe, NzDescriptionsModule, RouterLink],
  templateUrl: './card-list-item.html',
  styleUrl: './card-list-item.scss',
})
export class CardListItem {
  label = input<string>('');
  url = input<string>('');
  description = input<string>('');
}
