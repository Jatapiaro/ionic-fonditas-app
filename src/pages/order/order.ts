import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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
  total : number = 0;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.fonda = this.navParams.get('fonda');
    console.log(this.fonda);
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad OrderPage');
    console.log(this.fonda);
  }

  addEntrieToCart(item : any, index : number) {
    this.total += item.price;
    this.fonda.dayMenu.starters[index].quantity++;
  }

  deleteEntrieFromCart( item : any, index : number){
    if ( this.fonda.dayMenu.starters[index].quantity > 0){
      this.total -= item.price;
      this.fonda.dayMenu.starters[index].quantity--;
    }
  }



}
