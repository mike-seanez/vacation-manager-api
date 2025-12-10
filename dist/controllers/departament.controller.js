"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDepartment = exports.getAllDepartments = exports.createDepartament = void 0;
const departments_1 = require("../models/departments");
const createDepartament = async (req, res) => {
    try {
        const { name, description } = req.body;
        const department = await departments_1.departments.create({
            name,
            description,
        });
        res.status(201).json(department);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating department", error });
    }
};
exports.createDepartament = createDepartament;
const getAllDepartments = async (req, res) => {
    try {
        const response = await departments_1.departments.findAll();
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching departments", error });
    }
};
exports.getAllDepartments = getAllDepartments;
const deleteDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const department = await departments_1.departments.findByPk(id);
        if (!department) {
            return res.status(404).json({ message: "Department not found" });
        }
        await department.destroy();
        res.status(200).json({ message: "Department deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting department", error });
    }
};
exports.deleteDepartment = deleteDepartment;
//# sourceMappingURL=departament.controller.js.map