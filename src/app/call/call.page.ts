import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonListHeader
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  searchOutline,
  ellipsisVertical,
  arrowUpOutline,
  arrowDownOutline,
  videocamOutline,
  callOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-call',
  templateUrl: './call.page.html',
  styleUrls: ['./call.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonListHeader
  ]
})
export class CallPage implements OnInit {

  constructor() {
    addIcons({
      searchOutline,
      ellipsisVertical,
      arrowUpOutline,
      arrowDownOutline,
      videocamOutline,
      callOutline
    });
  }

  recentCalls = [
    {
      name: 'Narayanpur u.g.u.p school',
      avatar: 'https://i.pravatar.cc/150?img=11',
      time: 'Yesterday, 9:32 pm',
      missed: true,
      direction: 'in',
      type: 'video'
    },
    {
      name: 'Prisu (4)',
      avatar: 'https://i.pravatar.cc/150?img=32',
      time: '6 January, 10:32 pm',
      missed: false,
      direction: 'out',
      type: 'video'
    },
    {
      name: 'Prisu (3)',
      avatar: 'https://i.pravatar.cc/150?img=32',
      time: '6 January, 2:43 pm',
      missed: true,
      direction: 'in',
      type: 'video'
    },
    {
      name: 'Kalia2',
      avatar: 'https://i.pravatar.cc/150?img=54',
      time: '5 January, 8:01 pm',
      missed: false,
      direction: 'out',
      type: 'call'
    },
    {
      name: 'Rohan',
      avatar: 'https://i.pravatar.cc/150?img=54',
      time: '5 January, 8:01 pm',
      missed: true,
      direction: 'in',
      type: 'call'
    }
  ];

  ngOnInit() {}
}
