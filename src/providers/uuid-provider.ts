import { uuidv7 } from 'uuidv7';
import { UuidProviderInterface } from '../interfaces/providers/uuid-provider-interface';

export class UuidProvider implements UuidProviderInterface {
    public generate(): string {
        return uuidv7();
    }
}
