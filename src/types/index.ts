// Core type definitions will be added here
export interface User {
    id: string;
    email: string;
    name: string;
    role: 'teacher' | 'student';
    createdAt: Date;
}

export interface Classroom {
    id: string;
    name: string;
    description: string;
    subject: string;
    teacherId: string;
    teacherName: string;
    studentIds: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface AppError {
    type: 'validation' | 'authentication' | 'network' | 'general';
    message: string;
    field?: string;
}