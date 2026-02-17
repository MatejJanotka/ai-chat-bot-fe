import {Component} from '@angular/core';
import {Popover} from 'primeng/popover';
import {Button} from 'primeng/button';
import {FormField} from '@angular/forms/signals';
import {AiChatService} from '../../service/ai-chat-service';
import {Tooltip} from 'primeng/tooltip';

@Component({
  selector: 'app-prompt-settings-menu',
  imports: [
    Popover,
    Button,
    FormField,
    Tooltip
  ],
  templateUrl: './prompt-settings-menu.html',
  styleUrl: './prompt-settings-menu.scss',
})
export class PromptSettingsMenu {

  protected settingsForm;

  constructor(private readonly aiChatService: AiChatService) {
    this.settingsForm = this.aiChatService.settingsForm;
  }

  protected clearChatHistory(): void {
    this.aiChatService.clearChatHistory();
  }

}
