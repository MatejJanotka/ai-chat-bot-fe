import {Component, computed} from '@angular/core';
import {Textarea} from 'primeng/textarea';
import {FormsModule} from '@angular/forms';
import {AiChatService} from '../../service/ai-chat-service';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-chat-component',
  imports: [
    FormsModule,
    Textarea,
    DatePipe,
  ],
  templateUrl: './chat-component.html',
  styleUrl: './chat-component.scss',
})
export class ChatComponent {
  protected chatMessages = computed(() => this.aiChatService.chatHistory());
  protected promptText = "";

  constructor(private readonly aiChatService: AiChatService) {
  }

  protected sendMessage(event: Event) {
    event.preventDefault();
    this.aiChatService.sendMessage(this.promptText);
    this.promptText = "";
  }

  protected isFormInvalid() {
    return this.aiChatService.settingsForm().invalid();
  }
}
