export interface ApplicationUserDTO{
    id: string,
    fullName: string,
    email: string,
    phoneNumber: string | null,
}

export interface ApplicationUpdateUserDTO{
    Id: string,
    FullName: string,
    Email: string,
    PhoneNumber: string | null,
}