import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CrowdEntriesRoutingModule } from './crowd-entries-routing.module';
import { CrowdEntriesComponent } from './crowd-entries/crowd-entries.component';


@NgModule({
  declarations: [
    CrowdEntriesComponent
  ],
  imports: [
    CommonModule,
    CrowdEntriesRoutingModule
  ]
})
export class CrowdEntriesModule { }
