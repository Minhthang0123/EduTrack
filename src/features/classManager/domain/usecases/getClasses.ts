import type { Class } from "../entities/class";
import type { IClassRepository } from "../repositories/iClassRepository";

export class GetClasses {
    classRepository: IClassRepository;
    constructor(classRepository: IClassRepository) {
        this.classRepository = classRepository;
    }
    async getAll(): Promise<Class[]> {
        return await this.classRepository.getClasses();
    }
}