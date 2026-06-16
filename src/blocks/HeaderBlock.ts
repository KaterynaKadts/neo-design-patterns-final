import { IBlock } from '../models/IBlock';
import { ResumeModel } from '../models/ResumeModel';

export class HeaderBlock implements IBlock {
  constructor(private data: ResumeModel['header']) {}
  
  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'section header-section';
    container.innerHTML = `
      <h1>${this.data.fullName}</h1>
      <p><em>${this.data.title}</em></p>
      <p>${this.data.contacts.email || ''} ${this.data.contacts.phone || ''} ${this.data.contacts.location || ''}</p>
    `;
    return container;
  }
}