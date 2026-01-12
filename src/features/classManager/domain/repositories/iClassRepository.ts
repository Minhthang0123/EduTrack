import type { Class } from "../entities/class";

export interface IClassRepository {
    getClasses(): Promise<Class[]>;
    updateClass(id: string, classData: Class): Promise<void>;
    deleteClass(id: string): Promise<void>;
    createClass(classData: Class): Promise<void>;
}