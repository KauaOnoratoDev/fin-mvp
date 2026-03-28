import { HashProvider } from '../providers/hash-provider';

export class Password {
    private hash_password: string;
    private hashProvider: HashProvider;

    constructor(private password: string) {
        this.hashProvider = new HashProvider();
        this.hash_password = '';
    }

    public async value(): Promise<string> {
        await this.hash(this.password);
        return this.hash_password;
    }

    private async hash(password: string): Promise<void> {
        this.hash_password = await this.hashProvider.hash(password);
    }
}
