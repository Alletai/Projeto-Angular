import { Component } from '@angular/core';
import { Test } from '../test/test';

@Component({
  imports: [Test],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  receberNome(nomeRecebido: string){
    window.alert(`Nome recebido do componente filho: ${nomeRecebido}`);
  }
}
