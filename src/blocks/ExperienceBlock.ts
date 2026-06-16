import { IBlock } from '../models/IBlock';
import { Experience } from '../models/ResumeModel';
import { ProjectBlock } from './ProjectBlock';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class ExperienceBlock implements IBlock {
  constructor(private data: Experience[]) {}

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'section experience-section';
    container.innerHTML = `<h2>Experience</h2>`;

    this.data.forEach(exp => {
      const expDiv = document.createElement('div');
      expDiv.className = 'experience-item';
      expDiv.innerHTML = `<strong>${exp.position}</strong> at <em>${exp.company}</em> (${exp.start} – ${exp.end})`;
      
      exp.projects.forEach(proj => {
        const projectBlock = new ProjectBlock(proj);
        let element = projectBlock.render();
        
        if (proj.isRecent) {
          const decorated = new HighlightDecorator(projectBlock);
          element = decorated.render();
        }
        
        expDiv.appendChild(element);
      });
      container.appendChild(expDiv);
    });

    return container;
  }
}