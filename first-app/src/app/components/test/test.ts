import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { EnviaFormulario } from '../../services/envia-formulario';

@Component({
  imports: [],
  selector: 'app-test',
  styleUrl: './test.css',
  templateUrl: './test.html',
})
export class Test {
  private enviaFormularioService = inject(EnviaFormulario)
  protected readonly title = signal("testeando");
  readonly nome = "Logando um Nome";


  mostrarTitulo = false;
  
  @Input() PropVindaDoAlem!: string;

  @Input('nome') NomePersonalizado!: string;

  @Output() emitindoNome = new EventEmitter<string>();

  Submit(){
    this.enviaFormularioService.enviaInformacoesParaBackend("UPDATE Cliente SET ID = 2345678 WHERE ID = 1234567");
  }

  
  log(){
    this.emitindoNome.emit(this.nome);
  }

  listItems = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];
}
