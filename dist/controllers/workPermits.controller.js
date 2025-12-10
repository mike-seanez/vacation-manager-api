"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectWorkPermit = exports.acceptWorkPermit = exports.deleteWorkPermit = exports.updateWorkPermit = exports.getRejectedWorkPermitsByUserId = exports.getApprovedWorkPermitsByUserId = exports.getPendingWorkPermitsByUserId = exports.getActiveWorkPermitsByUserId = exports.getWorkPermitsByUserId = exports.getWorkPermitById = exports.getAllWorkPermits = exports.createWorkPermit = void 0;
const work_permits_1 = require("../models/work_permits");
const createWorkPermit = async (req, res) => {
    try {
        const { permit_date, start_time, end_time, reason } = req.body;
        const user = req.user;
        const workPermit = await work_permits_1.work_permits.create({
            user_id: user.dataValues.id,
            permit_date,
            start_time,
            end_time,
            reason,
            status: "pending",
        });
        res.status(201).json({
            message: "Work permit created successfully",
            workPermit,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating work permit", error });
    }
};
exports.createWorkPermit = createWorkPermit;
const getAllWorkPermits = async (req, res) => {
    try {
        const workPermits = await work_permits_1.work_permits.findAll();
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permits", error });
    }
};
exports.getAllWorkPermits = getAllWorkPermits;
const getWorkPermitById = async (req, res) => {
    try {
        const { id } = req.params;
        const workPermit = await work_permits_1.work_permits.findByPk(id);
        if (!workPermit) {
            return res.status(200).json({ message: "Work permit not found" });
        }
        res.status(200).json(workPermit);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permit", error });
    }
};
exports.getWorkPermitById = getWorkPermitById;
const getWorkPermitsByUserId = async (req, res) => {
    try {
        const user = req.user;
        const workPermits = await work_permits_1.work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
            },
        });
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permits", error });
    }
};
exports.getWorkPermitsByUserId = getWorkPermitsByUserId;
const getActiveWorkPermitsByUserId = async (req, res) => {
    try {
        const user = req.user;
        const workPermits = await work_permits_1.work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "active",
            },
        });
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving active work permits", error });
    }
};
exports.getActiveWorkPermitsByUserId = getActiveWorkPermitsByUserId;
const getPendingWorkPermitsByUserId = async (req, res) => {
    try {
        const user = req.user;
        const workPermits = await work_permits_1.work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "pending",
            },
        });
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving pending work permits", error });
    }
};
exports.getPendingWorkPermitsByUserId = getPendingWorkPermitsByUserId;
const getApprovedWorkPermitsByUserId = async (req, res) => {
    try {
        const user = req.user;
        const workPermits = await work_permits_1.work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "approved",
            },
        });
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving approved work permits", error });
    }
};
exports.getApprovedWorkPermitsByUserId = getApprovedWorkPermitsByUserId;
const getRejectedWorkPermitsByUserId = async (req, res) => {
    try {
        const user = req.user;
        const workPermits = await work_permits_1.work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "rejected",
            },
        });
        res.status(200).json(workPermits);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving rejected work permits", error });
    }
};
exports.getRejectedWorkPermitsByUserId = getRejectedWorkPermitsByUserId;
const updateWorkPermit = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, permit_date, start_time, end_time, reason } = req.body;
        const user = req.user;
        const workPermit = await work_permits_1.work_permits.findByPk(id);
        if (!workPermit) {
            return res.status(404).json({ message: "Work permit not found" });
        }
        if (workPermit.user_id !== user.dataValues.id) {
            return res.status(403).json({ message: "Not authorized to update this work permit" });
        }
        await workPermit.update({
            status,
            permit_date,
            start_time,
            end_time,
            reason,
        });
        res.status(200).json({
            message: "Work permit updated successfully",
            workPermit,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating work permit", error });
    }
};
exports.updateWorkPermit = updateWorkPermit;
const deleteWorkPermit = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const workPermit = await work_permits_1.work_permits.findByPk(id);
        if (!workPermit) {
            return res.status(404).json({ message: "Work permit not found" });
        }
        if (workPermit.dataValues.user_id !== user.dataValues.id) {
            return res.status(403).json({ message: "Not authorized to delete this work permit" });
        }
        await workPermit.destroy();
        res.status(200).json({
            message: "Work permit deleted successfully",
            workPermit,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting work permit", error });
    }
};
exports.deleteWorkPermit = deleteWorkPermit;
const acceptWorkPermit = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const workPermit = await work_permits_1.work_permits.findByPk(id);
        if (!workPermit) {
            return res.status(404).json({ message: "Work permit not found" });
        }
        // Validation if user is type employee is not allowed to accept work permits
        if (user.dataValues.role_id === 3) {
            return res.status(403).json({ message: "Not authorized to accept this work permit" });
        }
        await workPermit.update({
            status: "approved",
        });
        res.status(200).json({
            message: "Work permit approved successfully",
            workPermit,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error approving work permit", error });
    }
};
exports.acceptWorkPermit = acceptWorkPermit;
const rejectWorkPermit = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const workPermit = await work_permits_1.work_permits.findByPk(id);
        if (!workPermit) {
            return res.status(404).json({ message: "Work permit not found" });
        }
        // Validation if user is type employee is not allowed to reject work permits
        if (user.dataValues.role_id === 3) {
            return res.status(403).json({ message: "Not authorized to reject this work permit" });
        }
        await workPermit.update({
            status: "denied",
        });
        res.status(200).json({
            message: "Work permit rejected successfully",
            workPermit,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error rejecting work permit", error });
    }
};
exports.rejectWorkPermit = rejectWorkPermit;
//# sourceMappingURL=workPermits.controller.js.map