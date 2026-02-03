import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
@ViewChild('navbar') navbar!:ElementRef<HTMLElement>
@ViewChild('ref') ref!:ElementRef<HTMLElement>

changePadding():void{
this.navbar.nativeElement.classList.replace('p-4','p-5')
}
@HostListener('window:scroll',[])
changeHeight():void{
  if(window.scrollY>0){
this.navbar.nativeElement.classList.replace('p-4','p-3')
  }
  else{
    this.navbar.nativeElement.classList.replace('p-3','p-4')
  }

}
activeLink: string = '';
linksDesign(link: string):void{
  this.activeLink = link;
}

}
