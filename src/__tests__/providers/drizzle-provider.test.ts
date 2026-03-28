import { DrizzleProvider } from '../../providers/drizzle-provider';
import { db as database } from '../../database';
import { users } from '../../database/schemas/users';

const db = database as any;

jest.mock('../../database', () => ({
    db: {
        insert: jest.fn().mockReturnThis(),
        values: jest.fn().mockImplementation(() => Promise.resolve()),
    },
}));

jest.mock('../../providers/uuid-provider', () => {
    return {
        UuidProvider: jest.fn().mockImplementation(() => ({
            generate: jest.fn().mockReturnValue('mock-uuid-123'),
        })),
    };
});

describe('DrizzleProvider', () => {
    let sut: DrizzleProvider;

    beforeEach(() => {
        jest.clearAllMocks();
        sut = new DrizzleProvider();
    });

    it('deve inserir um usuário com os dados corretos no banco de dados', async () => {
        const mockUserData = {
            name: { value: () => 'John Doe' },
            email: { value: () => 'john@example.com' },
            password: { value: jest.fn().mockResolvedValue('hashed_password') },
            currency: { value: () => 'BRL' },
        };

        await sut.create(mockUserData as any);

        expect(db.insert).toHaveBeenCalledWith(users);

        expect(db.values).toHaveBeenCalledWith({
            id: 'mock-uuid-123',
            name: 'John Doe',
            email: 'john@example.com',
            hash_password: 'hashed_password',
            currency: 'BRL',
        });
    });

    it('deve lançar um erro genérico quando o banco de dados falhar', async () => {
        (db.values as jest.Mock).mockRejectedValueOnce(
            new Error('Falha ao criar usuário no banco de dados.'),
        );

        const mockUserData = {
            name: { value: () => 'Any Name' },
            email: { value: () => 'any@email.com' },
            password: { value: jest.fn().mockResolvedValue('pass') },
            currency: { value: () => 'BRL' },
        };

        await expect(sut.create(mockUserData as any)).rejects.toThrow(
            'Falha ao criar usuário no banco de dados.',
        );
    });
});
