import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-experience',
  imports: [Reveal, Icon],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly items = profile.experience;
}
