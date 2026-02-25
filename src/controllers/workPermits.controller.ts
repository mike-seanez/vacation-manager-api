import { Request, Response } from "express";
import { work_permits } from "../models/work_permits";
import { users } from "../models/users";

export const createWorkPermit = async (req: Request, res: Response) => {
    try {
        const { permit_date, start_time, end_time, reason } = req.body;
        const user = (req as any).user as users;

        const workPermit = await work_permits.create({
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating work permit", error });
    }
};

export const getAllWorkPermits = async (req: Request, res: Response) => {
    try {
        const workPermits = await work_permits.findAll();
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permits", error });
    }
};

export const getWorkPermitById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const workPermit = await work_permits.findByPk(id as string);
        if (!workPermit) {
            return res.status(200).json({ message: "Work permit not found" });
        }
        res.status(200).json(workPermit);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permit", error });
    }
};

export const getWorkPermitsByUserId = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user as users;
        const workPermits = await work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
            },
        });
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving work permits", error });
    }
};

export const getActiveWorkPermitsByUserId = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user as users;
        const workPermits = await work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "active",
            },
        });
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving active work permits", error });
    }
};

export const getPendingWorkPermitsByUserId = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user as users;
        const workPermits = await work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "pending",
            },
        });
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving pending work permits", error });
    }
};

export const getApprovedWorkPermitsByUserId = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user as users;
        const workPermits = await work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "approved",
            },
        });
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving approved work permits", error });
    }
};


export const getRejectedWorkPermitsByUserId = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user as users;
        const workPermits = await work_permits.findAll({
            where: {
                user_id: user.dataValues.id,
                status: "rejected",
            },
        });
        res.status(200).json(workPermits);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving rejected work permits", error });
    }
};

export const updateWorkPermit = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const { status, permit_date, start_time, end_time, reason } = req.body;
        const user = (req as any).user as users;

        const workPermit = await work_permits.findByPk(id as string);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating work permit", error });
    }
};

export const deleteWorkPermit = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = (req as any).user as users;

        const workPermit = await work_permits.findByPk(id as string);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting work permit", error });
    }
};

export const acceptWorkPermit = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = (req as any).user as users;

        const workPermit = await work_permits.findByPk(id as string);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error approving work permit", error });
    }
};

export const rejectWorkPermit = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = (req as any).user as users;

        const workPermit = await work_permits.findByPk(id as string);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error rejecting work permit", error });
    }
};
