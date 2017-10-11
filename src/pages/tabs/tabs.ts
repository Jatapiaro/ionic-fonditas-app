import { Component } from '@angular/core';

import { AboutPage } from '../about/about';
import { ContactPage } from '../contact/contact';
import { FavouritesPage } from '../favourites/favourites';

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

  tab1Root = FavouritesPage;
  tab2Root = AboutPage;
  tab3Root = ContactPage;

  constructor() {

  }
}
