import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { Restaurant } from '../../app/models/Restaurant';
import { SelectLocationPage } from '../select-location/select-location';
import { Camera, CameraOptions } from '@ionic-native/camera';
import { LocationService } from '../../app/services/location.service';

/**
 * Generated class for the RestaurantRegistrationPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-restaurant-registration',
  templateUrl: 'restaurant-registration.html',
})
export class RestaurantRegistrationPage {

  public restaurant : Restaurant = new Restaurant();

  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private camera : Camera,
    public locationService : LocationService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad RestaurantRegistrationPage');
  }

  ionViewWillEnter() {
    this.restaurant = new Restaurant();
    this.restaurant.name = "Some Name";
    this.restaurant.description = "Some description";
  }

  showSelectLocationModal() {
    this.navCtrl.push(SelectLocationPage);
  }

  public changePhoto() {

    const cameraOptions: CameraOptions = {
      quality: 50,
      destinationType: this.camera.DestinationType.DATA_URL,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      sourceType : this.camera.PictureSourceType.PHOTOLIBRARY
    };

    this.camera.getPicture(cameraOptions).then((imageData) => {
      this.restaurant.photo_dummy = 'data:image/jpeg;base64,' + imageData;
    }, (err) => {
      console.log("error in image loading");
    });

  }

}
