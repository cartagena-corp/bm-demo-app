import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class IframeMessageService {
  private iframes = new Map<string, HTMLIFrameElement>();

  setIframe(name: string, iframe: HTMLIFrameElement) {
    this.iframes.set(name, iframe);
  }

  sendMessage(name: string, type: string, payload: any) {
    const iframe = this.iframes.get(name);
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage(
        { type, payload },
        '*'
      );
    }
  }

  sendToken(name: string, token: string) {
    this.sendMessage(name, 'SET_TOKEN', { token });
  }
  
}
