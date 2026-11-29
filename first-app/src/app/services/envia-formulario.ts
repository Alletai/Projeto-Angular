import { Service } from '@angular/core';

@Service()
export class EnviaFormulario {
    enviaInformacoesParaBackend(info: string){
        window.alert(`Enviadno info para o backend: ${info}`);
    }
}
