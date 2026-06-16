import { IBlock } from '../models/IBlock';
import { ResumeModel } from '../models/ResumeModel';

export class SummaryBlock implements IBlock {
  constructor(private data: ResumeModel['summary']) {}

  render(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'section summary-section';
    container.innerHTML = `<h2>Summary</h2><p>${this.data.text}</p>`;
    return container;
  }
}