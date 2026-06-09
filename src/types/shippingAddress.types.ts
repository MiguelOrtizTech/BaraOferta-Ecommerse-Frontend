export interface ShippingAddressDTO{
    id: string,
    addressLine1: string,
    addressLine2: string,
    zipCode:string,
    city: string,
    country: string,
    userId: string,
    neighborhood: string,
    mainAddress: boolean,
    rowVersion: string,
};

export interface ShippingAddressInsertDTO{
    addressLine1: string,
    addressLine2: string,
    ZipCode:string,
    city: string,
    country: string,
    neighborhood: string,
    mainAddress: boolean,
}

export interface ShippingAddressDeleteDTO{
    id: string,
    rowVersion: string,
    isActive: boolean,
};