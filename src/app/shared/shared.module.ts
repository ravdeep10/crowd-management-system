import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';



@NgModule({
  declarations: [
    SidebarComponent,
    HeaderComponent,
    StatCardComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
