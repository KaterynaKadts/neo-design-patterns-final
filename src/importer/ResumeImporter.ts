import { AbstractImporter } from './AbstractImporter';
import { ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';

export class ResumeImporter extends AbstractImporter {
  protected validate(data: any): void {
    const required = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const key of required) {
      if (!data[key]) throw new Error(`Validation Error: Missing required block '${key}'`);
    }
  }

  protected map(data: any): ResumeModel {
    return data as ResumeModel;
  }

  protected render(model: ResumeModel, targetId: string): void {
    const container = document.getElementById(targetId);
    if (!container) throw new Error(`Element #${targetId} not found in DOM`);
    
    container.innerHTML = '';
    
    const keys: Array<keyof ResumeModel> = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const key of keys) {
      const block = BlockFactory.createBlock(key, model[key]);
      container.appendChild(block.render());
    }
  }
}