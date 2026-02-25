import { holidays } from "../models/holidays";
import { Request, Response } from "express";
import { users } from "../models/users";

export const createHoliday = async (req: Request, res: Response) => {
    try {
        const authUser = (req as any).user as users;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }
        const { description, date, year } = req.body;
        const holiday = await holidays.create({
            date,
            description,
            year,
            created_by: userId,
        });
        res.status(201).json(holiday);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating holiday", error });
    }
};

export const getAllHolidays = async (req: Request, res: Response) => {
    try {
        const response = await holidays.findAll();
        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching holidays", error });
    }
};

export const deleteHoliday = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const holiday = await holidays.findByPk(id as string);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        await holiday.destroy();
        res.status(200).json({ message: "Holiday deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting holiday", error });
    }
};

export const getHolidayById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const holiday = await holidays.findByPk(id as string);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        res.status(200).json(holiday);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching holiday", error });
    }
};

export const updateHoliday = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const { description, date, year } = req.body;
        const holiday = await holidays.findByPk(id as string);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        await holiday.update({
            date,
            description,
            year,
        });
        res.status(200).json(holiday);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating holiday", error });
    }
};