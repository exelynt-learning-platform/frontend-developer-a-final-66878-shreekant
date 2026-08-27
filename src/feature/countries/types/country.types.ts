export interface Country {
  id: string;
  country: string;
  flag: string;
  createdAt?: string;
}

export interface CountryApiResult extends Array<Country> {}
