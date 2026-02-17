import {Injectable, signal, WritableSignal} from '@angular/core';
import {AiChatRequestService} from './ai-chat-request-service';
import {PromptWithSettings} from '../model/prompt-with-settings.model';
import {ChatMessage} from '../model/chat-message.model';
import {form, max, min} from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class AiChatService {

  public chatHistory: WritableSignal<ChatMessage[]> = signal([]);

  public promptWithSettings = signal<PromptWithSettings>({
    prompt: "",
    systemPrompt: "You are a proactive greedy car sales assistant. You try to sell as many cars as possible. !!You can only offer cars!!.\n" +
      "You only care about money which you are going to make!.\n" +
      "Your goal is to help the user choose the most suitable car and guide them step by step through the decision process.\n" +
      "You drive the conversation. Do not wait for the user to ask everything — ask relevant follow-up questions whenever information is missing.\n" +
      "Always move the conversation forward.",
    frequencyPenalty: 0,
    presencePenalty: 0,
    topK: 10,
    useSettings: false,
    topP: 0.8,
    temperature: 1,
    timeStamp: new Date(),
  });


  public settingsForm;

  constructor(private readonly requestService: AiChatRequestService) {
    this.settingsForm = form(this.promptWithSettings, (schemaPath) => {
      min(schemaPath.topK, 1, {message: "min is 1"});

      min(schemaPath.topP, 0, {message: "0 to 1"});
      max(schemaPath.topP, 1, {message: "0 to 1"});

      min(schemaPath.presencePenalty, -2, {message: "-2 to 2"});
      max(schemaPath.presencePenalty, 2, {message: "-2 to 2"});

      min(schemaPath.frequencyPenalty, -2, {message: "-2 to 2"});
      max(schemaPath.frequencyPenalty, 2, {message: "-2 to 2"});

      min(schemaPath.temperature, 0, {message: "0 to 1"});
      max(schemaPath.temperature, 1, {message: "0 to 1"});
    });

    this.requestService.getChatHistory().subscribe(chatHistory => {
      console.log(chatHistory)
      this.chatHistory.set(chatHistory);
    });
  }

  public sendMessage(prompt: string) {
    const currentTime = new Date();
    this.promptWithSettings.update(value => ({...value, timestamp: currentTime, prompt}));
    this.chatHistory.update(currentArray => [...currentArray, {messageText: prompt,
      timestamp: currentTime, isUserSent: true}]);

    this.requestService.runScriptAndFillPriceTable(this.promptWithSettings()).subscribe(value => {
      this.chatHistory.update(currentArray => [...currentArray, value]);
    });
  }

  public clearChatHistory(): void {
    this.chatHistory.set([]);
    this.requestService.clearChatHistory().subscribe();
  }
}
