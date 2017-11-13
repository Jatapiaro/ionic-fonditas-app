import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';
import { HttpService } from "./http-service.service";

@Injectable()
export class ProductsService {

  constructor( private httpService : HttpService) { }

  public store ( data : any ) {
    return this.httpService.makePost('products', data, true).map(
      res => {
        localStorage.setItem( 'token', res.headers.get('Authorization') );
        return res.json().product;
      },
      error => {
        localStorage.setItem( 'token', error.headers.get('Authorization') );
        return error.json();
      }
    );
  }

}
