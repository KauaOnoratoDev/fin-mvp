import { DrizzleProvider } from '../../providers/drizzle-provider';
import { db } from '../../database';
import { users } from '../../database/schemas/users';
import { User } from '../../models/user';

// mock do db
jest.mock('../../database', () => ({
    db: {
        insert: jest.fn(),
    },
}));

// mock do hash provider
jest.mock('../../providers/hash-provider', () => ({
    HashProvider: jest.fn().mockImplementation(() => ({
        hash: jest.fn().mockResolvedValue('hashed_password_mock'),
    })),
}));

describe('DrizzleProvider', () => {
    let drizzleProvider: DrizzleProvider;

    beforeEach(() => {
        drizzleProvider = new DrizzleProvider();
    });

    it('deve inserir um usuário com os dados corretos no banco de dados', async () => {
        const mockValues = jest.fn();

        (db.insert as jest.Mock).mockReturnValue({
            values: mockValues,
        });

        const userMock = {
            name: { value: () => 'John Doe' },
            email: { value: () => 'john@example.com' },
            password: { value: () => '123456Aa@' },
            currency: { value: () => 'BRL' },
        } as unknown as User;

        await drizzleProvider.create(userMock);

        expect(db.insert).toHaveBeenCalledWith(users);

        expect(mockValues).toHaveBeenCalledWith(
            expect.objectContaining({
                name: 'John Doe',
                email: 'john@example.com',
                password_hash: 'hashed_password_mock',
                currency: 'BRL',
                created_at: expect.any(Date),
            }),
        );
    });
});
