import type { IClassRepository } from "../repositories/iClassRepository";

export class CreateClass {
    classRepository: IClassRepository;
    constructor(classRepository: IClassRepository) {
        this.classRepository = classRepository;
    }
    async create(classData: any): Promise<void> {
        return await this.classRepository.createClass(classData);
    }
}