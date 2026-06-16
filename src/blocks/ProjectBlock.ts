import { IBlock } from '../models/IBlock';
import { Project } from '../models/ResumeModel';

export class ProjectBlock implements IBlock {
  constructor(private data: Project) {}

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'project-item';
    container.innerHTML = `• ${this.data.name} – ${this.data.description}`;
    return container;
  }
}