export interface CurrencyAmount {
  currency: string | null;
  amount: number;
  actual: number;
}

export interface Rate {
  base: string;
  counter: string;
  rate: number;
}

export interface Address {
  address: string;
  tag: string | null;
  protocol: string;
  uri: string;
  alternatives: any[];
}

export interface PaymentSummary {
  uuid: string;
  merchantDisplayName: string;
  merchantId: string;
  dateCreated: number;
  expiryDate: number;
  quoteExpiryDate: number | null;
  acceptanceExpiryDate: number | null;
  quoteStatus: string;
  reference: string;
  type: string;
  subType: string;
  status: string;
  displayCurrency: CurrencyAmount;
  walletCurrency: CurrencyAmount;
  paidCurrency: CurrencyAmount;
  feeCurrency: CurrencyAmount;
  displayRate: Rate | null;
  exchangeRate: Rate | null;
  address: Address | null;
  returnUrl: string;
  redirectUrl: string;
  transactions: any[];
  refund: any | null;
  refunds: any[];
}
