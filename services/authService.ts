// WARNING: This is a simulated authentication service for demonstration purposes.
// It uses localStorage and is NOT secure for production use.

// A simple, insecure "hashing" function for the simulation.
const simpleHash = (password: string): string => {
    // In a real app, use a strong, salted hashing algorithm like bcrypt.
    return `hashed_${password}_salt_v1`;
};

const USERS_KEY = 'nutriai_users';
const SESSION_KEY = 'nutriai_session';

const getUsers = (): Record<string, string> => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : {};
};

export const signUp = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    return new Promise(resolve => {
        setTimeout(() => { // Simulate network delay
            const users = getUsers();
            if (users[email.toLowerCase()]) {
                resolve({ success: false, message: 'User with this email already exists.' });
            } else {
                users[email.toLowerCase()] = simpleHash(password);
                localStorage.setItem(USERS_KEY, JSON.stringify(users));
                resolve({ success: true, message: 'Sign up successful! Please log in.' });
            }
        }, 500);
    });
};

export const login = async (email: string, password: string): Promise<{ success: boolean; message: string; user?: string }> => {
    return new Promise(resolve => {
        setTimeout(() => { // Simulate network delay
            const users = getUsers();
            const userEmail = email.toLowerCase();
            if (!users[userEmail] || users[userEmail] !== simpleHash(password)) {
                resolve({ success: false, message: 'Invalid email or password.' });
            } else {
                localStorage.setItem(SESSION_KEY, userEmail);
                resolve({ success: true, message: 'Login successful!', user: userEmail });
            }
        }, 500);
    });
};

export const logout = (): void => {
    localStorage.removeItem(SESSION_KEY);
};

export const getCurrentUser = (): string | null => {
    return localStorage.getItem(SESSION_KEY);
};
