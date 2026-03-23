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
  IonIcon
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { searchOutline } from 'ionicons/icons';

@Component({
  selector: 'app-status',
  templateUrl: './status.page.html',
  styleUrls: ['./status.page.scss'],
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
    IonIcon
  ]
})
export class StatusPage implements OnInit {

  constructor() {
    addIcons({ searchOutline });
  }

  statuses = [
    { name: 'Pradeep', img: 'https://i.pravatar.cc/150?img=1' },
    { name: 'Jyoti', img: 'https://i.pravatar.cc/150?img=2' },
    { name: 'Kanhu', img: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Niraj', img: 'https://i.pravatar.cc/150?img=4' },
  ];

   channels = [
    {
      name: 'Yahoo Finance',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/CNN.svg'
    },
    {
      name: 'CNN',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/CNN.svg'
    },
    {
      name: 'Minecraft',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/CNN.svg'
    }
  ];
  ngOnInit() {}
}
