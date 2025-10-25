


// token-storage.ts
export class TokenStorage {
  static get(): string | null { return localStorage.getItem('HeuresSupAuthToken'); }
  static set(t: string) { localStorage.setItem('HeuresSupAuthToken', t); }
  static clear() { localStorage.removeItem('HeuresSupAuthToken'); }
}
