import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { LocationService } from '../../app/services/location.service';
import { Location } from '../../app/models/Location';
import { AgmCoreModule } from '@agm/core';
import { MapsAPILoader } from '@agm/core';

declare var google:any;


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
  public zoom : number;


  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private locationService : LocationService,
    private mapsAPILoader : MapsAPILoader) {
      this.location = new Location();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SelectLocationPage');
  }

  ionViewWillEnter() {
    this.zoom = 17;
    this.loadCurrentPosition();
    this.autocomplete();
  }

  loadCurrentPosition() {

    this.locationService.getLocalization().then(
      (resp) => {
        this.location = new Location();
        this.location.latitude = resp.coords.latitude;
        this.location.longitude = resp.coords.longitude;
        this.getAddressFromCoordinates();
      }
    ).catch(

      (error) => {
        console.log("Error getting location", error);
      }

    );

  }

  getAddressFromCoordinates() {
    let geocoder = new google.maps.Geocoder();
    let latlng = {lat:this.location.latitude , lng: this.location.longitude};
    geocoder.geocode( {'location': latlng}, (results, status) => {
      this.location.address = results[0].formatted_address;
      console.log(JSON.stringify(this.location));
    });
  }

  autocomplete() {
    this.mapsAPILoader.load().then(() => {
      let autocomplete = new google.maps.places.Autocomplete( document.getElementById('autocomplete').getElementsByTagName('input')[0], {});
        google.maps.event.addListener(autocomplete, 'place_changed', () => {
        let place = autocomplete.getPlace();
        this.location.latitude  = place.geometry.location.lat();
        this.location.longitude = place.geometry.location.lng();
        console.log(this.location);
      });
    });
  }

}
