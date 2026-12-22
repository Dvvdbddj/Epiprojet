export interface CredentialEntry {
    id: string;
    site: string;
    username: string;
    password: string;
    createdAt: string;
    updatedAt: string;
}

export interface EncryptedVault {
    salt: string;
    iv: string;
    authTag: string;
    ciphertext: string;
}

export interface GeneratorOptions {
    length: number;
    uppercaseLetter: boolean;
    lowercaseLetter: boolean;
    digits: boolean;
    symbols: boolean;
}