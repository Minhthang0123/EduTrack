export interface Class {
    id: string;
    name: string;        // Tên lớp: 10A1, 11B2...
    levelGradeId: string; // ID của khối lớp mà lớp này thuộc về
    description?: string;
}