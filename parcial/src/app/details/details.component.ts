import { Component } from '@angular/core';
import { ImageBasicDemo } from "../imagenlogo/imagenlogo.component";
import { InputTextFloatlabelDemo } from "../inputtext/inputtext.component";
import { ButtonBasicDemo } from "../button/button.component";
import { MenubarBasicDemo } from "../menubar/menubar.component";
import { ToastSeverityDemo } from "../toast/toast.component";

@Component({
  selector: 'app-details',
  imports: [ImageBasicDemo, InputTextFloatlabelDemo, ButtonBasicDemo, MenubarBasicDemo, ToastSeverityDemo],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {

}
