import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the FavouritesPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-favourites',
  templateUrl: 'favourites.html',
})
export class FavouritesPage {

  fondas : any[] = [

    {
      nombre: "Yoshi's Island",
      latitud: 10.98,
      longitud: 44.98,
      distancia: 'A 2km de ti',
      imagen: 'laravel',
      descripcion: 'Lorem ipsum de no se que locura',

      menuDelDia: {

        entradas: [
          {
            nombre: 'Sopa de fideo',
            precio: 10,
          },
          {
            nombre: 'Sopa de verduras',
            precio: 10,
          }
        ],

        platoFuerte: [
          {
            nombre: 'Bistek',
            precio: 30,
          },
          {
            nombre: 'Verdura',
            precio: 30,
          }
        ],

        postres: [
          {
            flan: 'Caldura',
            precio: 0,
          },
          {
            nombre: 'Jamaica',
            precio: 0,
          }
        ]

      }
    },

  ];

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad FavouritesPage');
    console.log(JSON.stringify(this.fondas));
  }

}
