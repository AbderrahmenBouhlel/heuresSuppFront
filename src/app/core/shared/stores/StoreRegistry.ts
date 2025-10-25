import { Injectable } from '@angular/core';
import { BaseResettableStore } from './BaseResettableStore';


@Injectable({
    providedIn:'root'
})

export class StoreRegistry {
  private stores: BaseResettableStore<any>[] = [];

  register(store: BaseResettableStore<any>) {
    this.stores.push(store);
  }

  clearAll() {
    for (const store of this.stores) {
      if (store.isInitialized()) {
        console.log("clearing store: ", store.constructor.name);
        store.clearStore();
      }else {
        console.log("store is not initialized , skipping ...")
      }
    }
  }
}