import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { itemlista } from './itemlista';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.component.html',
  styleUrl: './lista-compras.component.scss'
})
export class ListaComprasComponent {
  item: string = '';
  lista: itemlista[] = [];

  AdicionarItem() {
    let Itemlista = new itemlista();
    Itemlista.nome = this.item;
    Itemlista.id = this.lista.length + 1;

    this.lista.push(Itemlista);

    this.item = '';
  }

  riscarItem(itemlista: itemlista) {
    itemlista.comprado = !itemlista.comprado;
  }
  limparlista() {
    this.lista = [];
  }
}
