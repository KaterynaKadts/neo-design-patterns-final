import { IBlock } from '../models/IBlock';
import { ResumeModel } from '../models/ResumeModel';
import { HeaderBlock } from './HeaderBlock';
import { SummaryBlock } from './SummaryBlock';
import { ExperienceBlock } from './ExperienceBlock';
import { EducationBlock } from './EducationBlock';
import { SkillsBlock } from './SkillsBlock';

export class BlockFactory {
  static createBlock(type: keyof ResumeModel, data: any): IBlock {
    switch (type) {
      case 'header': return new HeaderBlock(data);
      case 'summary': return new SummaryBlock(data);
      case 'experience': return new ExperienceBlock(data);
      case 'education': return new EducationBlock(data);
      case 'skills': return new SkillsBlock(data);
      default: throw new Error(`Unknown block type: ${type}`);
    }
  }
}