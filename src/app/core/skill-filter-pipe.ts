import { Pipe, PipeTransform } from '@angular/core';
import { Project } from '../Shared/Interface/model.interface';

@Pipe({
  name: 'skillFilter',
})
export class SkillFilterPipe implements PipeTransform {

  transform(projects: Project[], category: string): Project[] {
    if (!projects || !category) return projects;
    return projects.filter(p =>
      p.toolsLabel.toLowerCase().includes(category.replace('-', ' '))
    );
  }

}
