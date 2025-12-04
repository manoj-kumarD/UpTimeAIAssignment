import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';

import { ProfilePanelComponent } from './components/profile-panel/profile-panel.component';
import { ContributionsComponent } from './components/contributions/contributions.component';
import { TabsPanelComponent } from './components/tabs-panel/tabs-panel.component';

import { NgxEchartsModule } from 'ngx-echarts';


@NgModule({
  declarations: [
    AppComponent,
    ProfilePanelComponent,
    ContributionsComponent,
    TabsPanelComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts')
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
