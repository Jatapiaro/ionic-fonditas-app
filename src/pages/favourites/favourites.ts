import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { OrderPage } from '../order/order';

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
      name: "Yoshi's Island",
      latitude: 10.98,
      longitude: 44.98,
      distance: 'A 2km de ti',
      image: 'https://firebasestorage.googleapis.com/v0/b/fonditas-26794.appspot.com/o/images%2F1507702157.jpg?alt=media&token=38d98600-7f05-4c75-90cb-bdb73e5934c6',
      description: 'Lorem ipsum de no se que locura',

      dayMenu: {

        starters: [
          {
            name: 'Sopa de fideo',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'cualquier basura',
            price: 50,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de fideo',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'cualquier basura',
            price: 50,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de fideo',
            price: 10,
            sold_out: true,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'cualquier basura',
            price: 50,
            sold_out: true,
            quantity: 0,
          }
        ],

        mainDish: [
          {
            name: 'Bistek',
            price: 30,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Verdura',
            price: 20,
            sold_out: true,
            quantity: 0,
          }
        ],

        desserts: [
          {
            name: 'Flan',
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Jamaica',
            price: 0,
            sold_out: false,
            quantity: 0,
          }
        ],

        drinks: [
          {
            name: "Agua de Jamaica",
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: "Cerveza - Modelo",
            price: 35,
            sold_out: true,
            quantity: 0,
          }
        ]

      }
    },

    {
      name: "Icalli",
      latitude: 8.98,
      longitude: 32.98,
      distance: 'A 1km de ti',
      image: 'https://pbs.twimg.com/media/CwKlz9GWYAE57Pt.jpg',
      description: 'Comida Gourmet al alcance de todos',

      dayMenu: {

        starters: [
          {
            name: 'Sopa de codito',
            price: 15,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de papa',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 50,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de fideo',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'cualquier basura',
            price: 50,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Sopa de fideo',
            price: 10,
            sold_out: true,
            quantity: 0,
          },
          {
            name: 'Sopa de verduras',
            price: 10,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'cualquier basura',
            price: 50,
            sold_out: true,
            quantity: 0,
          }
        ],

        mainDish: [
          {
            name: 'Chilaquiles',
            price: 30,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Filete de pescado',
            price: 30,
            sold_out: true,
            quantity: 0,
          },
          {
            name: 'Milanesa de res',
            price: 20,
            sold_out: true,
            quantity: 0,
          },
          {
            name: 'Milanesa de pollo',
            price: 20,
            sold_out: true,
            quantity: 0,
          },
          {
            name: 'Albondigas',
            price: 15,
            sold_out: true,
            quantity: 0,
          }
        ],

        desserts: [
          {
            name: 'Flan',
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Pastel',
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Gelatina',
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: 'Dulce pequeño',
            price: 0,
            sold_out: false,
            quantity: 0,
          }
        ],

        drinks: [
          {
            name: "Agua de Jamaica",
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: "Cerveza - Modelo",
            price: 35,
            sold_out: true,
            quantity: 0,
          },
          {
            name: "Agua de Tamarindo",
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: "Agua de Horchata",
            price: 0,
            sold_out: false,
            quantity: 0,
          },
          {
            name: "Agua de Mango",
            price: 10,
            sold_out: true,
            quantity: 0,
          }
        ]
      }
    }


  ];

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad FavouritesPage');
    console.log(this.fondas);
  }

  goToOrder(fonda : any) {
    this.navCtrl.push( OrderPage, { fonda: fonda } );
  }

}
