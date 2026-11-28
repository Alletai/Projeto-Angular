import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-test',
  styleUrl: './test.css',
  templateUrl: './test.html',
})
export class Test {
  protected readonly title = signal("testeando");
  

  Submit(){
    window.alert("testeando o botão");
  }
}
