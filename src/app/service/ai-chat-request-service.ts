import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ChatMessage} from '../model/chat-message.model';
import {PromptWithSettings} from '../model/prompt-with-settings.model';

@Injectable({
  providedIn: 'root',
})
export class AiChatRequestService {

  constructor(private readonly http: HttpClient) {
  }

  public runScriptAndFillPriceTable(promptWithSettings: PromptWithSettings): Observable<ChatMessage> {
    return this.http.post<ChatMessage>("http://localhost:8080/generate", promptWithSettings);
  }

  public getChatHistory(): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>("http://localhost:8080/history");
  }

  public clearChatHistory(): Observable<void> {
    return this.http.delete<void>("http://localhost:8080/history");
  }
}
