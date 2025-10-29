import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonButton, IonContent, IonHeader, IonIcon, IonItem, IonTitle, IonToolbar} from '@ionic/angular/standalone';
import {FoodService} from "../../services/food.service";
import {FoodResultModel} from "../../models/food-result.model";
import {addIcons} from "ionicons";
import {scan} from "ionicons/icons";
import {BarcodeScanner} from "@capacitor-mlkit/barcode-scanning";

@Component({
  selector: 'app-scan',
  templateUrl: './scan.page.html',
  styleUrls: ['./scan.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonIcon, IonItem]
})
export class ScanPage {

  private readonly _foodService = inject(FoodService);

  foodResult: WritableSignal<FoodResultModel|undefined> = signal(undefined);

  constructor() {
    addIcons({scan});
  }

  async scan() {

    const granted = await BarcodeScanner.requestPermissions();

    if(!granted) {
      console.log('Not granted');
      return;
    }

    const {barcodes} = await BarcodeScanner.scan();

    this._foodService.get(barcodes[0].displayValue).subscribe({
      next: (result) => {
        console.log(result);
        this.foodResult.set(result);
      },
      error: err => {
        console.log(err);
      },
    });
  }

}
