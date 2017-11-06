import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';
import { HttpService } from "./http-service.service";
import { Geolocation } from '@ionic-native/geolocation';
import { Location } from '../models/Location';

@Injectable()
export class LocationService {

  location : Location = new Location();

  constructor( private geolocation : Geolocation ) { }

  getLocalization() {
    return this.geolocation.getCurrentPosition();
  }

  resetLocationObject() {
    this.location = new Location();
  }

}
