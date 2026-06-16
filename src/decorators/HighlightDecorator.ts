import { IBlock } from '../models/IBlock';

export class HighlightDecorator implements IBlock {
  constructor(private wrappee: IBlock) {}

  render(): HTMLElement {
    const element = this.wrappee.render();
    element.classList.add('highlight');
    return element;
  }
}