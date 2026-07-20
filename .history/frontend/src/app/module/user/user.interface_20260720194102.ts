/**/ */






export interface ICreateVendorPayload {
    password: string;
    vendor: {
        name: string;
        email: string;
        profilePhoto: string;

    }
}