import { User } from '../../models/user';

describe('User', () => {
    it('deve criar um usuário válido', () => {
        const fixedDate = new Date('2026-03-31T12:00:00Z');

        const user = new User(
            'John Doe',
            'john@example.com',
            '123456Aa@',
            'BRL',
            fixedDate,
        );

        expect(user.name.value()).toBe('John Doe');
        expect(user.email.value()).toBe('john@example.com');
        expect(user.password.value()).toBe('123456Aa@');
        expect(user.currency.value()).toBe('BRL');
        expect(user.created_at).toBe(fixedDate);
    });

    it('deve gerar id e created_at se não forem fornecidos', () => {
        const user = new User(
            'Jane Doe',
            'jane@example.com',
            '123456Aa@',
            'USD',
        );

        expect(user.id).toBeDefined();
        expect(typeof user.id).toBe('string');
        expect(user.created_at).toBeInstanceOf(Date);
    });

    it('deve lançar erro se senha for inválida', () => {
        expect(() => {
            new User('John Doe', 'john@example.com', '123', 'BRL');
        }).toThrow();
    });

    it('deve lançar erro se email for inválido', () => {
        expect(() => {
            new User('John Doe', 'invalid-email', '123456Aa@', 'BRL');
        }).toThrow();
    });

    it('deve lançar erro se nome for inválido', () => {
        expect(() => {
            new User('', 'john@example.com', '123456Aa@', 'BRL');
        }).toThrow();
    });

    it('deve lançar erro se currency for inválida', () => {
        expect(() => {
            new User('John Doe', 'john@example.com', '123456Aa@', '');
        }).toThrow();
    });
});
