import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonImg
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,

  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonImg
  ],
})

export class Tab2Page {

  produtos = [

    {
      nome: 'Colar e Par de Brincos em Prata em  formato de Coração',
      categoria: 'Joias de Prata',
      descricao: 'Conjunto elegante de colar e brincos em prata com delicado formato de coração.',
      preco: '100,00',
      imagem: 'assets/produto1.jpg'
    },

    {
      nome: 'Colar de Prata',
      categoria: 'Joias de Prata',
      descricao: 'Colar sofisticado em prata com acabamento brilhante e moderno.',
      preco: '60,00',
      imagem: 'assets/produto2.jpg'
    },

    {
      nome: 'Pulseira de Prata com Pedras',
      categoria: 'Joias de Prata',
      descricao: 'Pulseira refinada em prata com pedras decorativas e design delicado.',
      preco: '95,00',
      imagem: 'assets/produto3.jpg'
    },

    {
      nome: 'Anel de Coração em Prata',
      categoria: 'Joias de Prata',
      descricao: 'Anel romântico em prata com detalhe em formato de coração.',
      preco: '50,00',
      imagem: 'assets/produto4.jpg'
    },

    {
      nome: 'Trio de Colares em Prata',
      categoria: 'Joias de Prata',
      descricao: 'Conjunto sofisticado com trio de colares em prata para compor diferentes estilos.',
      preco: '150,00',
      imagem: 'assets/produto5.jpg'
    }

  ];

  indice = 0;

  anterior() {

    if (this.indice > 0) {

      this.indice--;

    }

  }

  proximo() {

    if (this.indice < this.produtos.length - 1) {

      this.indice++;

    }

  }

}