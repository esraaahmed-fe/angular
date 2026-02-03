import { Component, ElementRef, ViewChild } from '@angular/core';
import { PortfolioImages } from '../../portfolio-images';




@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {

items:PortfolioImages[]=[
  {id:1,image: "images/images-daniels1.png"},
  {id:2,image: "images/images-daniels1 (1).png"},
  {id:3,image: "images/images-daniels1 (2).png"},
  {id:4,image: "images/images-daniels1.png"},
  {id:5,image: "images/images-daniels1 (1).png"},
  {id:6,image: "images/images-daniels1 (2).png"},

]




selectedImage=''
flag:boolean=false;
showModel(image: string):void{
    this.selectedImage = image;
  this.flag=true;
}
  hideModel(e:PointerEvent):void {
    let target=e.target as HTMLElement;
  if(target.classList.contains('outerContainer')){
    this.flag = false;
  }

  }
}
