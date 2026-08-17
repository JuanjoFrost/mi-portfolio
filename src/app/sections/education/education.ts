import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-education',
  imports: [Reveal, Icon],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  protected readonly studies = profile.education;
  protected readonly certifications = profile.certifications;
  protected readonly volunteering = profile.volunteering;
}
