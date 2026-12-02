import { ChatWidgetComponent } from './components/ChatWidgetComponent.js';
import { FooterComponent } from './components/FooterComponent.js';
import { HeaderComponent } from './components/HeaderComponent.js';
import { LiveActivityComponent } from './components/LiveActivityComponent.js';
import { NotificationBarComponent } from './components/NotificationBarComponent.js';
import { ToastComponent } from './components/ToastComponent.js';

export class BasePage {
    /**
     * @param {import('playwright/test').Page } page
     */
    constructor(page) {
        this.page = page;
        this.chatWidget = new ChatWidgetComponent(page);
        this.footer = new FooterComponent(page);
        this.header = new HeaderComponent(page);
        this.liveActivity = new LiveActivityComponent(page);
        this.notification = new NotificationBarComponent(page);
        this.toast = new ToastComponent(page);
    }

    get caminho() {
        return '/';
    }

    async abrir() {
        await this.page.goto(this.caminho);
    }
}