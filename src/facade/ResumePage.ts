import { ResumeImporter } from '../importer/ResumeImporter';

export class ResumePage {
  static async init(jsonPath: string, targetId: string = 'resume-content'): Promise<void> {
    try {
      const importer = new ResumeImporter();
      await importer.importAndRender(jsonPath, targetId);
    } catch (error) {
      console.error('Failed to initialize ResumePage:', error);
    }
  }
}