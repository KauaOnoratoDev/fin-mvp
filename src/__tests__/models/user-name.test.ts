import { UserName } from '../../models/user-name';

describe('UserName', () => {
    it('should create a valid username', () => {
        const userName = new UserName('John Doe');

        expect(userName.value()).toBe('John Doe');
    });

    it('should throw error for invalid username', () => {
        expect(() => {
            new UserName('');
        }).toThrow();
    });
});
