import { IBlock } from '../models/IBlock';
import { Skills } from '../models/ResumeModel';

export class SkillsBlock implements IBlock {
  constructor(private data: Skills) {}

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'section skills-section';
    container.innerHTML = `<h2>Skills</h2>`;
    const ul = document.createElement('ul');
    ul.className = 'skills-list';
    if (this.data.core) ul.innerHTML += `<li><strong>core:</strong> ${this.data.core.join(', ')}</li>`;
    if (this.data.tools) ul.innerHTML += `<li><strong>tools:</strong> ${this.data.tools.join(', ')}</li>`;
    if (this.data.languages) ul.innerHTML += `<li><strong>languages:</strong> ${this.data.languages.join(', ')}</li>`;
    container.appendChild(ul);
    return container;
  }
}