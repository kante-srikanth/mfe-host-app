import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';

@Component({
  selector: 'app-remote-wrapper',
  template: `<div #container></div>`,
})
export class RemoteWrapperComponent implements OnInit {
  @Input() sso: any;
  @ViewChild('container', { static: true }) containerRef!: ElementRef;

  async ngOnInit() {
    const container = this.containerRef.nativeElement;

    const remoteModule = await loadRemoteModule({
      type: 'module',
      remoteEntry: 'http://localhost:4173/assets/remoteEntry.js',
      exposedModule: './mountApp',
    });
    console.log('remoteModule:', remoteModule);

    const { mount } = remoteModule;
    mount(container, { sso: this.sso });
  }
}
