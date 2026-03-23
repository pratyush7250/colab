import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { addIcons } from 'ionicons';
import {
  videocamOutline,
  callOutline,
  ellipsisVertical,
  happyOutline,
  attachOutline,
  cameraOutline,
  mic
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonAvatar,
  IonBackButton,
  IonFooter,
  IonInput
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-chat-details',
  standalone: true,
  templateUrl: './chat-details.page.html',
  styleUrls: ['./chat-details.page.scss'],
  imports: [
    CommonModule,
    FormsModule,

    // Ionic components used in HTML
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonAvatar,
    IonBackButton,
    IonFooter,
    IonInput
  ]
})
export class ChatDetailsPage implements OnInit {

  userId!: string;

  constructor(private route: ActivatedRoute) {
    this.userId = this.route.snapshot.paramMap.get('id')!;
    console.log('Chat user id:', this.userId);

    // Register icons
    addIcons({
      videocamOutline,
      callOutline,
      ellipsisVertical,
      happyOutline,
      attachOutline,
      cameraOutline,
      mic
    });
  }

  ngOnInit() {}
}
