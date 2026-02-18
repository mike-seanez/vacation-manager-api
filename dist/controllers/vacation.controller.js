"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPendingVacations = exports.rejectVacation = exports.acceptVacation = exports.getRejectedVacationsByUserId = exports.getApprovedVacationsByUserId = exports.getPendingVacationsByUserId = exports.getActiveVacationsByUserId = exports.getVacationsByUserId = exports.getVacationById = exports.checkVacationElegibility = exports.getVacationBalance = exports.updateVacation = exports.deleteVacation = exports.getAllVacations = exports.createVacation = void 0;
const mail_helper_1 = require("../helpers/mail.helper");
const departments_1 = require("../models/departments");
const users_1 = require("../models/users");
const vacation_balances_1 = require("../models/vacation_balances");
const vacation_requests_1 = require("../models/vacation_requests");
const createVacation = async (req, res) => {
    try {
        const { start_date, end_date, user_id, total_days, reason } = req.body;
        const personInCharge = await users_1.users.findByPk(user_id);
        if (!personInCharge) {
            return res.status(200).json({ message: "Person in charge not found" });
        }
        const vacation = await vacation_requests_1.vacation_requests.create({
            start_date,
            end_date,
            user_id,
            total_days,
            status: "pending",
            reason,
        });
        await (0, mail_helper_1.sendPersonInChargeNewVacationRequestMail)(personInCharge.dataValues.email, vacation.user);
        res.status(201).json(vacation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating vacation", error });
    }
};
exports.createVacation = createVacation;
const getAllVacations = async (req, res) => {
    try {
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            include: [
                {
                    model: users_1.users,
                    as: 'user',
                    attributes: ["full_name", "email", "username", "position", "department_id", "phone", "join_date"],
                    include: [
                        {
                            model: departments_1.departments,
                            as: 'department',
                            attributes: ["name"],
                        },
                        {
                            model: vacation_balances_1.vacation_balances,
                            as: 'vacation_balances',
                            attributes: ["available_days", "used_days"],
                        },
                    ],
                },
            ],
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getAllVacations = getAllVacations;
const deleteVacation = async (req, res) => {
    try {
        const { id } = req.params;
        const vacation = await vacation_requests_1.vacation_requests.findByPk(id);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        await vacation.destroy();
        res.status(200).json({ message: "Vacation deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting vacation", error });
    }
};
exports.deleteVacation = deleteVacation;
const updateVacation = async (req, res) => {
    try {
        const { id } = req.params;
        const { start_date, end_date, reason, total_days } = req.body;
        const vacation = await vacation_requests_1.vacation_requests.findByPk(id);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        await vacation.update({
            start_date,
            end_date,
            reason,
            total_days
        });
        res.status(200).json(vacation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating vacation", error });
    }
};
exports.updateVacation = updateVacation;
const getVacationBalance = async (req, res) => {
    try {
        const authUser = req.user;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }
        const balance = await vacation_balances_1.vacation_balances.findOne({
            where: {
                user_id: userId,
            },
        });
        if (!balance) {
            return res.status(404).json({ message: "Balance not found" });
        }
        res.status(200).json(balance);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching balance", error });
    }
};
exports.getVacationBalance = getVacationBalance;
const checkVacationElegibility = async (req, res) => {
    try {
        const authUser = req.user;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }
        const user = await users_1.users.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const join_date = new Date(user.dataValues.join_date);
        const months_employed = Math.floor((Date.now() - join_date.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
        const is_elegible = months_employed >= 12;
        const response = {
            joinDate: join_date.toISOString().split("T")[0],
            monthsEmployed: months_employed,
            isEligible: is_elegible,
            nextEligibilityDate: !is_elegible ? new Date(join_date.getFullYear() + 1, join_date.getMonth(), join_date.getDate()).toISOString().split("T")[0] : null,
        };
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching balance", error });
    }
};
exports.checkVacationElegibility = checkVacationElegibility;
const getVacationById = async (req, res) => {
    try {
        const { id } = req.params;
        const vacation = await vacation_requests_1.vacation_requests.findByPk(id);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        res.status(200).json(vacation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacation", error });
    }
};
exports.getVacationById = getVacationById;
const getVacationsByUserId = async (req, res) => {
    try {
        const userIdParam = req.params.user_id ?? req.params.id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                user_id: userId,
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getVacationsByUserId = getVacationsByUserId;
const getActiveVacationsByUserId = async (req, res) => {
    try {
        const userIdParam = req.params.user_id ?? req.params.id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "active",
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getActiveVacationsByUserId = getActiveVacationsByUserId;
const getPendingVacationsByUserId = async (req, res) => {
    try {
        const userIdParam = req.params.user_id ?? req.params.id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "pending",
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getPendingVacationsByUserId = getPendingVacationsByUserId;
const getApprovedVacationsByUserId = async (req, res) => {
    try {
        const userIdParam = req.params.user_id ?? req.params.id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "approved",
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getApprovedVacationsByUserId = getApprovedVacationsByUserId;
const getRejectedVacationsByUserId = async (req, res) => {
    try {
        const userIdParam = req.params.user_id ?? req.params.id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "denied",
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getRejectedVacationsByUserId = getRejectedVacationsByUserId;
const acceptVacation = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const vacation = await vacation_requests_1.vacation_requests.findByPk(id);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        if (user.dataValues.id === vacation.user.person_in_charge_id) {
            await vacation.update({
                status: "preapproved",
                reviewed_by: user.dataValues.id,
            });
            const personInCharge = await users_1.users.findByPk(vacation.user.person_in_charge_id);
            if (!personInCharge) {
                return res.status(200).json({ message: "Person in charge not found" });
            }
            const humanResourcesActive = await users_1.users.findAll({
                where: {
                    role_id: 2,
                    active: 1,
                }
            });
            await (0, mail_helper_1.aproveNewVacationRequestMail)(personInCharge, vacation.user, humanResourcesActive);
        }
        else if (user.dataValues.id !== vacation.user.person_in_charge_id && user.dataValues.role_id === 2) {
            await vacation.update({
                status: "approved",
                reviewed_by: user.dataValues.id,
            });
            // Update user's balance
            const userBalance = await vacation_balances_1.vacation_balances.findOne({
                where: {
                    user_id: vacation.dataValues.user_id,
                },
            });
            if (!userBalance) {
                return res.status(404).json({ message: "Balance not found" });
            }
            await userBalance.update({
                available_days: userBalance.dataValues.available_days - vacation.dataValues.total_days,
                used_days: userBalance.dataValues?.used_days ? userBalance.dataValues.used_days + vacation.dataValues.total_days : vacation.dataValues.total_days,
            });
        }
        res.status(200).json(vacation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error accepting vacation", error });
    }
};
exports.acceptVacation = acceptVacation;
const rejectVacation = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const vacation = await vacation_requests_1.vacation_requests.findByPk(id);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        await vacation.update({
            status: "denied",
            reviewed_by: user.dataValues.id,
        });
        res.status(200).json(vacation);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error rejecting vacation", error });
    }
};
exports.rejectVacation = rejectVacation;
const getPendingVacations = async (req, res) => {
    try {
        const vacations = await vacation_requests_1.vacation_requests.findAll({
            where: {
                status: "pending",
            },
        });
        res.status(200).json(vacations);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};
exports.getPendingVacations = getPendingVacations;
//# sourceMappingURL=vacation.controller.js.map