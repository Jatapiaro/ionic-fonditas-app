import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the DayMenuPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-day-menu',
  templateUrl: 'day-menu.html',
})
export class DayMenuPage {

  public currentMenu : any = {
    starters: [],
    midDish: [],
    mainDish: [],
    desserts: [],
    drinks: []
  }

  public publishedMenu : any = {
    starters: [],
    midDish: [],
    mainDish: [],
    desserts: [],
    drinks: []
  }

  public showData : any = {
    starters: [],
    midDish: [],
    mainDish: [],
    desserts: [],
    drinks: []
  };

  public dayMenu : any;

  public showingProducts : boolean = true;
  public showAddedAdvice : boolean = false;
  public showRemovedAdvice : boolean = false;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.dayMenu = this.navParams.get('dayMenu');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad DayMenuPage');
  }

  ionViewWillEnter() {
    this.sortData();
    this.showingProducts = true;
    this.showData = this.currentMenu;
  }

  public switchData() {
    this.showingProducts = !this.showingProducts;
    this.showData = (this.showingProducts)? this.currentMenu : this.publishedMenu;
  }

  public addProductToDayMenu( item : any, index : number ) {
    if ( this.showRemovedAdvice ) {
      this.showRemovedAdvice = false;
    }
    this.showAddedAdvice = true;
    this.pushProductToCorrectCategory ( item, index );
    setTimeout(() => {
      this.showAddedAdvice = false;
    }, 1500);
    console.log(item);
  }

  public removeProductFromDayMenu( item : any, index : number ) {
    if ( this.showAddedAdvice ) {
      this.showAddedAdvice = false;
    }
    this.showRemovedAdvice = true;
    this.pushProductToCorrectCategory ( item, index );
    setTimeout(() => {
      this.showRemovedAdvice = false;
    }, 1500);
    console.log(item);
  }


  private pushProductToCorrectCategory( item : any, index : number ) {
    let category = item.category;
    switch( category ){
      case 'Entradas': {
        if ( !item.active ) {
          this.currentMenu.starters[index].active = true;
          this.currentMenu.starters.splice(index, 1);
          this.publishedMenu.starters.push(item);
        } else {
          this.publishedMenu.starters[index].active = false;
          this.publishedMenu.starters.splice(index, 1);
          this.currentMenu.starters.push(item);
        }
        break;
      }
      case 'Intermedios': {
        this.currentMenu.midDish[index].active = true;
        this.currentMenu.midDish.splice(index, 1);
        this.publishedMenu.midDish.push(item);
        break;
      }
      case 'Plato Fuerte': {
        this.currentMenu.mainDish[index].active = true;
        this.currentMenu.mainDish.splice(index, 1);
        this.publishedMenu.mainDish.push(item);
        break;
      }
      case 'Bebidas': {
        this.currentMenu.drinks[index].active = true;
        this.currentMenu.drinks.splice(index, 1);
        this.publishedMenu.drinks.push(item);
        break;
      }
      case 'Postres': {
        this.currentMenu.desserts[index].active = true;
        this.currentMenu.desserts.splice(index, 1);
        this.publishedMenu.desserts.push(item);
        break;
      }
    }
  }

  sortData() {
    for( let item of this.dayMenu.starters ){
      if ( item.active ) {
        this.dayMenu.starters.push( item );
      } else {
        this.currentMenu.starters.push( item );
      }
    }
    for( let item of this.dayMenu.midDish ){
      if ( item.active ) {
        this.dayMenu.midDish.push( item );
      } else {
        this.currentMenu.midDish.push( item );
      }
    }
    for( let item of this.dayMenu.mainDish ){
      if ( item.active ) {
        this.dayMenu.mainDish.push( item );
      } else {
        this.currentMenu.mainDish.push( item );
      }
    }
    for( let item of this.dayMenu.desserts ){
      if ( item.active ) {
        this.dayMenu.desserts.push( item );
      } else {
        this.currentMenu.desserts.push( item );
      }
    }
    for( let item of this.dayMenu.drinks ){
      if ( item.active ) {
        this.dayMenu.drinks.push( item );
      } else {
        this.currentMenu.drinks.push( item );
      }
    }
  }

}
