import { Injectable } from '@angular/core';
import 'rxjs/Rx';
import { Storage } from '@ionic/storage';
import { LoadingController, Loading } from "ionic-angular";
import { HttpService } from "./http-service.service";

@Injectable()
export class AuthenticationService {

  public token : string = '';

  constructor( private httpService : HttpService) { }

  public authenticate( data : any ){
    return this.httpService.makePost('authenticate', data, false).map(
      res => {
        return res.json().token;
      },
      error => {
        return error.json();
      }
    );
  }

  public register( data : any ){
    return this.httpService.makePost('register', data).map(
      res => {
        return res.json().token;
      },
      error => {
        return error.json();
      }
    );
  }

}
