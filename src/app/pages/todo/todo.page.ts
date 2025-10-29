import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ActionSheetController, AlertController,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {TaskModel} from "../../models/task.model";
import {addIcons} from "ionicons";
import {add, checkmark, closeOutline, trash} from "ionicons/icons";

@Component({
  selector: 'app-todo',
  templateUrl: './todo.page.html',
  styleUrls: ['./todo.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonInput, IonButton, IonIcon]
})
export class TodoPage {

  private readonly _asController: ActionSheetController = inject(ActionSheetController);
  private readonly _alertController: AlertController = inject(AlertController);

  taskInput: string = '';
  tasks = signal<TaskModel[]>([]);

  constructor() {
    addIcons({add, checkmark, closeOutline, trash})
  }

  addTask() {
    let trim = this.taskInput.trim();
    if(!trim){
      return;
    }
    this.tasks.update(t => [...t,{name: trim, checked: false}]);
    this.taskInput = '';
  }


  async displayAction(task: TaskModel) {
    const as = await this._asController.create({
      header: 'Actions',
      buttons: [
        {
          text: task.checked ? 'undo' : 'do',
          icon: task.checked ? closeOutline : checkmark,
          handler: () => {
            task.checked = !task.checked;
            as.dismiss();
          }
        },
        {
          text: 'Delete',
          icon: trash,
          handler: async () => {
            const alert = await this._alertController.create({
              header: 'Confirm',
              buttons: [
                {
                  text: 'Cancel',
                },
                {
                  text: 'Confirm',
                  handler: () => {
                    this.tasks.update(t => t.filter(t => t.name !== task.name));
                  }
                },
              ],
            });
            await alert.present()
          }
        }
      ],
    });

    await as.present();
  }
}
