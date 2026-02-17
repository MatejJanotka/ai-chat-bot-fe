export interface PromptWithSettings {
  prompt: string;
  systemPrompt: string;
  topP: number;
  topK: number;
  presencePenalty: number;
  frequencyPenalty: number;
  temperature: number;
  useSettings: boolean;
  timeStamp: Date;
}
