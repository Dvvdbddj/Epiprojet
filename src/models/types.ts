import { } from "./../vaultServices";

export interface CredentialEntry {
    id: string;
    site: string;
    username: string;
    password: string;
    createdAt: string;
    updatedAt: string;
}

export interface EncryptedData {
    salt: string;
    iv: string;
    authTag: string;
    ciphertext: string;
}

export interface GeneratorOptions {

}