import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { OrderPage } from '../order/order';
import { RestaurantsService } from '../../app/services/restaurants.service';
import { LoadingController } from 'ionic-angular';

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

  restaurants : any[] = [

  ];

  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private restaurantsService : RestaurantsService,
    private loadingCtrl : LoadingController) {

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad FavouritesPage');
    console.log(this.restaurants);
  }

  ionViewWillEnter() {
    console.log('ionViewEnter FavouritesPage');
    this.updatePageData();
  }

  updatePageData() {

    let loading = this.loadingCtrl.create({
      content: 'Estamos obteniendo la información de tus fondas favoritas 😋',
      spinner: 'bubbles'
    });

    loading.present();
    this.restaurantsService.restaurants().subscribe(
      data => {

        let restaurantsData = data;

        for ( let restaurant of restaurantsData) {

          for ( let product of restaurant.products ) {

            switch( product.category ) {
              case 'Entradas': {
                restaurant.dayMenu.starters.push(product);
                break;
              }
              case 'Intermedios': {
                restaurant.dayMenu.midDish.push(product);
                break;
              }
              case 'Plato Fuerte': {
                restaurant.dayMenu.mainDish.push(product);
                break;
              }
              case 'Bebidas': {
                restaurant.dayMenu.drinks.push(product);
                break;
              }
              case 'Postres': {
                restaurant.dayMenu.desserts.push(product);
                break;
              }
            }

          }

        }

        this.restaurants = restaurantsData;
        console.log( JSON.stringify(this.restaurants) );
        loading.dismiss();

      },
      error => {
        loading.dismiss();
      }
    );
  }

  goToOrder(fonda : any) {
    this.navCtrl.push( OrderPage, { fonda: fonda } );
  }

}
