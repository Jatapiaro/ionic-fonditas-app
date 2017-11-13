import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController } from 'ionic-angular';
import { CreateProductPage } from '../create-product/create-product';

/**
 * Generated class for the MyProductsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-my-products',
  templateUrl: 'my-products.html',
})
export class MyProductsPage {

  public restaurant : any = {
    starters: [],
    midDish: [],
    mainDish: [],
    desserts: [],
    drinks: []
  };

  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private modalController : ModalController) {
    this.restaurant = this.navParams.get('restaurant');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad MyProductsPage');
  }

  goToCreateProductPage() {
    let modal = this.modalController.create( CreateProductPage );
    modal.onDidDismiss(data => {
      if( data.returnParam ) {
        this.appendProduct( data.product );
      }
    });
    modal.present();
  }

  appendProduct( product : any ) {
    let category = product.category;
    switch( category ){
      case 'Entradas': {
        this.restaurant.dayMenu.starters.push(product);
        break;
      }
      case 'Intermedios': {
        this.restaurant.dayMenu.midDish.push(product);
        break;
      }
      case 'Plato Fuerte': {
        this.restaurant.dayMenu.mainDish.push(product);
        break;
      }
      case 'Bebidas': {
        this.restaurant.dayMenu.drinks.push(product);
        break;
      }
      case 'Postres': {
        this.restaurant.dayMenu.desserts.push(product);
        break;
      }
    }
  }

}
