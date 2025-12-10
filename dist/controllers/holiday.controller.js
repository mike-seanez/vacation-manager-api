"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateHoliday = exports.getHolidayById = exports.deleteHoliday = exports.getAllHolidays = exports.createHoliday = void 0;
const holidays_1 = require("../models/holidays");
const createHoliday = async (req, res) => {
    try {
        const authUser = req.user;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }
        const { description, date, year } = req.body;
        const holiday = await holidays_1.holidays.create({
            date,
            description,
            year,
            created_by: userId,
        });
        res.status(201).json(holiday);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating holiday", error });
    }
};
exports.createHoliday = createHoliday;
const getAllHolidays = async (req, res) => {
    try {
        const response = await holidays_1.holidays.findAll();
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching holidays", error });
    }
};
exports.getAllHolidays = getAllHolidays;
const deleteHoliday = async (req, res) => {
    try {
        const { id } = req.params;
        const holiday = await holidays_1.holidays.findByPk(id);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        await holiday.destroy();
        res.status(200).json({ message: "Holiday deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting holiday", error });
    }
};
exports.deleteHoliday = deleteHoliday;
const getHolidayById = async (req, res) => {
    try {
        const { id } = req.params;
        const holiday = await holidays_1.holidays.findByPk(id);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        res.status(200).json(holiday);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching holiday", error });
    }
};
exports.getHolidayById = getHolidayById;
const updateHoliday = async (req, res) => {
    try {
        const { id } = req.params;
        const { description, date, year } = req.body;
        const holiday = await holidays_1.holidays.findByPk(id);
        if (!holiday) {
            return res.status(404).json({ message: "Holiday not found" });
        }
        await holiday.update({
            date,
            description,
            year,
        });
        res.status(200).json(holiday);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating holiday", error });
    }
};
exports.updateHoliday = updateHoliday;
//# sourceMappingURL=holiday.controller.js.map