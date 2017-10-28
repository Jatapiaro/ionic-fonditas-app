import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { Cart } from '../../app/models/Cart';

/**
 * Generated class for the OrderPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-order',
  templateUrl: 'order.html',
})
export class OrderPage {

  showCartButton : boolean = false;
  fonda : any;
  cart : Cart;


  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.fonda = this.navParams.get('fonda');
    this.cart = new Cart();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad OrderPage');
    console.log(this.fonda);
  }

  addItem(item : any) {
    this.cart.addItem( item );
  }

  removeItem( item : any){
    this.cart.removeItem( item );
  }



}
