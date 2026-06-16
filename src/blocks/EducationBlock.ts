import { IBlock } from '../models/IBlock';
import { Education } from '../models/ResumeModel';

export class EducationBlock implements IBlock {
  constructor(private data: Education[]) {}

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'section education-section';
    container.innerHTML = `<h2>Education</h2>`;
    this.data.forEach(edu => {
      const div = document.createElement('div');
      div.className = 'education-item';
      div.innerHTML = `${edu.degree} ${edu.field}, ${edu.institution} (${edu.graduation})`;
      container.appendChild(div);
    });
    return container;
  }
}