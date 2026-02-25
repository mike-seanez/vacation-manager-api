import { departments } from "../models/departments";
import { Request, Response } from "express";

export const createDepartment = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body;
        const department = await departments.create({
            name,
            description,
        });
        res.status(201).json(department);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating department", error });
    }
};

export const getAllDepartments = async (req: Request, res: Response) => {
    try {
        const response = await departments.findAll();
        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching departments", error });
    }
};

export const deleteDepartment = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const department = await departments.findByPk(id as string);
        if (!department) {
            return res.status(404).json({ message: "Department not found" });
        }
        await department.destroy();
        res.status(200).json({ message: "Department deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting department", error });
    }
};