import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { UserService } from '../../app/services/user.service';
import { CreateProductPage } from '../create-product/create-product';
import { MyProductsPage } from '../my-products/my-products';
import { DayMenuPage } from '../day-menu/day-menu';

/**
 * Generated class for the AdministrationDashboardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-administration-dashboard',
  templateUrl: 'administration-dashboard.html',
})
export class AdministrationDashboardPage {

  public restaurant : any = {
    open: false,
  };

  constructor(public navCtrl: NavController,
    public navParams: NavParams,
    private userService : UserService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AdministrationDashboardPage');
  }

  ionViewWillEnter(){
    this.updatePageData();
  }

  updatePageData(){
    this.userService.myRestaurant().subscribe(
      restaurant => {
        this.restaurant = restaurant;
        this.orderDishes();
        console.log(this.restaurant);
      },
      error => {
        console.log(error);
      }
    );
  }

  public myRestaurantOpenClose(){
    this.userService.myRestaurantOpenClose().subscribe(
      restaurant => {
        this.restaurant = restaurant;
        this.orderDishes();
        console.log(this.restaurant);
      },
      error => {
        console.log(error);
      }
    );
  }

  public goToMyProductsPage() {
    this.navCtrl.push( MyProductsPage, { 'restaurant': this.restaurant } );
  }

  public goToDayMenuPage() {
    this.navCtrl.push( DayMenuPage, { 'dayMenu': this.restaurant.dayMenu } );
  }

  private orderDishes() {
    for ( let product of this.restaurant.products ) {

      product['removeButtonStyle'] = false;
      product['addButtonStyle'] = false;

      switch( product.category ) {
        case 'Entradas': {
          this.restaurant.dayMenu.starters.push(product);
          break;
        }
        case 'Intermedios': {
          this.restaurant.dayMenu.midDish.push(product);
          break;
        }
        case 'Plato Fuerte': {
          this.restaurant.dayMenu.mainDish.push(product);
          break;
        }
        case 'Bebidas': {
          this.restaurant.dayMenu.drinks.push(product);
          break;
        }
        case 'Postres': {
          this.restaurant.dayMenu.desserts.push(product);
          break;
        }
      }

    }
  }

}
