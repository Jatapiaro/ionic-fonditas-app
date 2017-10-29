import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, Platform } from 'ionic-angular';
import { DatePicker } from '@ionic-native/date-picker';
import { AlertController } from 'ionic-angular';

/**
 * Generated class for the ConfirmOrderPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-confirm-order',
  templateUrl: 'confirm-order.html',
})
export class ConfirmOrderPage {

  restaurant : any;
  order : any;
  hourOfArrive : string;
  public enableDatePicker:boolean = true;
  public dateOptions : any = {
    year: "numeric",
    month: "short",
    day: "numeric"
  };

  constructor(public navCtrl : NavController,
    public navParams : NavParams,
    private datePicker : DatePicker,
    private platform : Platform,
    private alertController : AlertController) {

    this.restaurant = this.navParams.get('restaurant');
    this.order = this.navParams.get('order');

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ConfirmOrderPage');
  }

  ionViewWillEnter() {
    this.enableDatePicker = this.platform.is('ios') || this.platform.is('android')
  }

  showDatePicker(){
    let now = new Date();
    this.datePicker.show({
      date: (this.order.hourOfArrive)? this.order.hourOfArrive : new Date(),
      mode: 'time',
      is24Hour: true,
      allowOldDates: false
    }).then(
      date => {
        this.order.hourOfArrive = date;
        this.dateChange();
      }
    ).catch((e) => {
      console.log(e);
    });
  }

  dateChange(){
    this.hourOfArrive = this.order.hourOfArrive;
  }

  procedToPayment(){
    if ( !this.order.hourOfArrive ){
      let alert = this.alertController.create({
        title: 'Confirma la hora de tu llegada',
        subTitle: `Por favor confirma a que hora llegarás a comer`,
        buttons: ['Cerrar']
      });
      alert.present();
    }
  }

}
