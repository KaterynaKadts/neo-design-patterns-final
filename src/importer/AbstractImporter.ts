import { ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter {
  public async importAndRender(jsonPath: string, targetId: string): Promise<void> {
    const rawData = await this.fetchData(jsonPath);
    this.validate(rawData);
    const model = this.map(rawData);
    this.render(model, targetId);
  }

  protected async fetchData(jsonPath: string): Promise<any> {
    const response = await fetch(jsonPath);
    if (!response.ok) throw new Error('Failed to load JSON data');
    return response.json();
  }

  protected abstract validate(data: any): void;
  protected abstract map(data: any): ResumeModel;
  protected abstract render(model: ResumeModel, targetId: string): void;
}