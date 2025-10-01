import { Component } from '@angular/core';
import { ImageBasicDemo } from "../imagenlogo/imagenlogo.component";
import { InputTextFloatlabelDemo } from "../inputtext/inputtext.component";
import { ButtonBasicDemo } from "../button/button.component";
import { MenubarBasicDemo } from "../menubar/menubar.component";
import { ImageMain } from "../principimag/principimag.component";
import { Card1 } from "../card1/card1.component";
import { Card2 } from "../card2/card2.component";
import { Card3 } from "../card3/card3.component";
import { AccordionBasicDemo } from "../acordeon/acordeon.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-home',
  imports: [ImageBasicDemo, InputTextFloatlabelDemo, ButtonBasicDemo, MenubarBasicDemo, ImageMain, Card1, Card2, Card3, AccordionBasicDemo, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
