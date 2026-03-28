import { HashProvider } from '../../providers/hash-provider';
import argon2 from 'argon2';

jest.mock('argon2');

describe('HashProvider', () => {
    let hashProvider: HashProvider;

    beforeEach(() => {
        hashProvider = new HashProvider();
    });

    it('should call argon2.hash with correct password', async () => {
        const hashMock = jest.fn().mockResolvedValue('hashed-password');

        (argon2.hash as jest.Mock) = hashMock;

        const result = await hashProvider.hash('123456');

        expect(hashMock).toHaveBeenCalledWith('123456');
        expect(result).toBe('hashed-password');
    });

    it('should call argon2.verify with correct values', async () => {
        const verifyMock = jest.fn().mockResolvedValue(true);

        (argon2.verify as jest.Mock) = verifyMock;

        const result = await hashProvider.verify('123456', 'hashed');

        expect(verifyMock).toHaveBeenCalledWith('hashed', '123456');
        expect(result).toBe(true);
    });
});
