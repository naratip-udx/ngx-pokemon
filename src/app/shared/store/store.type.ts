import { Signal } from '@angular/core';

export type StoreSignals<T> = {
  [K in keyof T]: Signal<T[K]>;
};
