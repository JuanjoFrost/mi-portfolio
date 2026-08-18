import { Component, computed, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';
import { UI } from '../../i18n/ui';
import { formatDate } from '../../shared/dates';

@Component({
  selector: 'app-education',
  imports: [Reveal, Icon],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  protected readonly i18n = inject(I18n);

  protected readonly studies = computed(() => {
    const lang = this.i18n.lang();
    return profile.education.map((study) => ({
      title: study.title[lang],
      school: study.school,
      period: `${formatDate(study.start, lang)} — ${
        study.end ? formatDate(study.end, lang) : UI.present[lang]
      }`,
      description: study.description?.[lang],
    }));
  });

  protected readonly certifications = computed(() => {
    const lang = this.i18n.lang();
    return profile.certifications.map((cert) => ({
      ...cert,
      formattedDate: formatDate(cert.date, lang),
    }));
  });

  protected readonly volunteering = computed(() => {
    const lang = this.i18n.lang();
    return profile.volunteering.map((item) => ({
      role: item.role,
      organization: item.organization,
      formattedDate: formatDate(item.date, lang),
      description: item.description?.[lang],
    }));
  });
}
