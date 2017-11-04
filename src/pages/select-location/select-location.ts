import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { LocationService } from '../../app/services/location.service';
import { Location } from '../../app/models/Location';

/**
 * Generated class for the SelectLocationPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-select-location',
  templateUrl: 'select-location.html',
})
export class SelectLocationPage {

  private location : Location;

  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private locationService : LocationService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SelectLocationPage');
  }

  ionViewWillEnter() {

    this.locationService.getLocalization().then(
      (resp) => {
        this.location = new Location();
        this.location.latitude = resp.coords.latitude;
        this.location.longitude = resp.coords.longitude;
        console.log(this.location);
      }
    ).catch(

      (error) => {
        console.log("Error getting location", error);
      }

    );

  }

}
