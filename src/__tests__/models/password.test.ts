import { Password } from '../../models/password';
import { HashProvider } from '../../providers/hash-provider';

jest.mock('../../providers/hash-provider');

describe('Password', () => {
    it('should hash password when calling send', async () => {
        const hashMock = jest.fn().mockResolvedValue('hashed');

        (HashProvider as jest.Mock).mockImplementation(() => ({
            hash: hashMock,
        }));

        const password = new Password('123456');

        const result = await password.value();

        expect(hashMock).toHaveBeenCalledWith('123456');
        expect(result).toBe('hashed');
    });
});
