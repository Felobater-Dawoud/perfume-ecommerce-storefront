export type CheckoutCustomerInfo = {
  fullName: string;
  phone: string;
  address: string;
  note?: string;
};

export type CheckoutLineItem = {
  productName: string;
  size: string;
  quantity: number;
  price: number;
  giftWrap: boolean;
};

export type CheckoutFormState = CheckoutCustomerInfo;
