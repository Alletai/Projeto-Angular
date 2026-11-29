import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-test',
  styleUrl: './test.css',
  templateUrl: './test.html',
})
export class Test {
  protected readonly title = signal("testeando");
  
  mostrarTitulo = false;

  Submit(event: any) {
    window.alert(`Testeando o evento ${event}`);
  }

  listItems = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];
}
