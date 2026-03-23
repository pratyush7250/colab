import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  cameraOutline,
  qrCodeOutline,
  ellipsisVertical,
  chatbubbleOutline,
  callOutline,
  peopleOutline,
  timeOutline
} from 'ionicons/icons';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonText,
  IonBadge
} from '@ionic/angular/standalone';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';
import { UserService, User } from '../service/user.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    // Ionic components
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonSearchbar,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonText,
    IonBadge,
  ]
})
export class ChatPage {
  photo: string | undefined;
  chats: any[] = [];
  constructor(private router: Router, private userService: UserService
  ) {
    addIcons({
      cameraOutline,
      qrCodeOutline,
      ellipsisVertical,
      chatbubbleOutline,
      callOutline,
      peopleOutline,
      timeOutline
    });
  }
  ngOnInit() {
    this.loadUsers();
  }
  //camera access
  async openCamera() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
      });

      this.photo = image.dataUrl!;
      console.log('Camera image captured');

    } catch (error) {
      console.error('Camera error:', error);
      alert('Camera permission denied or not supported on this device');
    }
  }

  //barcode access
  async scanBarcode() {
    // Request permission
    const permission = await BarcodeScanner.requestPermissions();
    if (permission.camera !== 'granted') {
      alert('Camera permission denied');
      return;
    }

    // Start scanning
    const result = await BarcodeScanner.scan();

    if (result.barcodes.length > 0) {
      const scannedValue = result.barcodes[0].rawValue;
      console.log('Scanned value:', scannedValue);

      alert(`Scanned: ${scannedValue}`);
    }
  }
  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (users) => {

        this.chats = users.map((user, index) => ({
          id: user._id,
          name: user.name,
          message: user.email,
          time: 'Now',
          unread: 0,
          avatar: `https://i.pravatar.cc/150?img=${index + 1}`
        }));

      },
      error: (err) => {
        console.error('Error fetching users', err);
      }
    });
  }

  
  openChat(chatId: string) {
    this.router.navigate(['/chat-details', chatId]);
  }
}
