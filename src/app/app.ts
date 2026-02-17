import {Component, signal} from '@angular/core';
import {ChatComponent} from './component/chat-component/chat-component';
import {PromptSettingsMenu} from './component/prompt-settings-menu/prompt-settings-menu';

@Component({
  selector: 'app-root',
  imports: [ChatComponent, PromptSettingsMenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ai-chat-bot-fe');
}
