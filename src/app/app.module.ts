import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpModule } from '@angular/http';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { MyApp } from './app.component';

import { AboutPage } from '../pages/about/about';
import { ContactPage } from '../pages/contact/contact';
import { HomePage } from '../pages/home/home';
import { TabsPage } from '../pages/tabs/tabs';

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

///////////// Services /////////////
/*
* Each time you create a new page, add it on the providers Array
*/
import { HttpService } from '../app/services/http-service.service';
import { AuthenticationService } from '../app/services/authentication.service';
import { ValidEmailService } from '../app/services/valid-email.service';
import { ImagesService } from '../app/services/images.service';


///////////// Registration Pages /////////////
/*
* Each time you create a new page, add it on the declarations array
* and also on the entryComponents array
*/
import { RegistrationPage } from '../pages/registration/registration';
import { SignUpPage } from '../pages/sign-up/sign-up';


///////////// Favourites Page /////////////
/*
* Each time you create a new page, add it on the declarations array
* and also on the entryComponents array
*/
import { FavouritesPage } from  '../pages/favourites/favourites';


///////////// Native Plugins /////////////
/*
* Each time you add a new native plugin, add it on the providers Array
*/
import { Camera } from '@ionic-native/camera';

@NgModule({
  declarations: [
    MyApp,
    AboutPage,
    ContactPage,
    HomePage,
    TabsPage,
    RegistrationPage,
    SignUpPage,
    FavouritesPage,
  ],
  imports: [
    BrowserModule,
    HttpModule,
    IonicModule.forRoot(MyApp,{
      backButtonText: 'Regresar',
    }),
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    AboutPage,
    ContactPage,
    HomePage,
    TabsPage,
    RegistrationPage,
    SignUpPage,
    FavouritesPage,
  ],
  providers: [
    StatusBar,
    SplashScreen,
    HttpService,
    AuthenticationService,
    ValidEmailService,
    Camera,
    ImagesService,
    {provide: ErrorHandler, useClass: IonicErrorHandler}
  ]
})
export class AppModule {}
