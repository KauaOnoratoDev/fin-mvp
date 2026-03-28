export interface HashProviderInterface {
    hash(password: string): Promise<string>;
    verify(password: string, hash_password: string): Promise<boolean>;
}
