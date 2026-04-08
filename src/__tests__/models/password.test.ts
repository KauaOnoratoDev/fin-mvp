import { Password } from '../../models/password';

describe('Password', () => {
    it('deve aceitar uma senha válida', () => {
        const password = new Password('123456Aa@');

        expect(password.value()).toBe('123456Aa@');
    });

    it('deve rejeitar senha sem maiúscula', () => {
        expect(() => {
            new Password('123456aa@');
        }).toThrow();
    });

    it('deve rejeitar senha sem número', () => {
        expect(() => {
            new Password('abcdefAa@');
        }).toThrow();
    });

    it('deve rejeitar senha sem caractere especial', () => {
        expect(() => {
            new Password('123456Aa');
        }).toThrow();
    });
});
