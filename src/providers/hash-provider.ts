import argon2 from 'argon2';
import { HashProviderInterface } from '../interfaces/providers/hash-provider-interface';

export class HashProvider implements HashProviderInterface {
    public async hash(password: string): Promise<string> {
        return await argon2.hash(password);
    }

    public async verify(
        password: string,
        hash_password: string,
    ): Promise<boolean> {
        return await argon2.verify(hash_password, password);
    }
}
