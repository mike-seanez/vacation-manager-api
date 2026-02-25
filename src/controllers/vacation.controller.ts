import { aproveNewVacationRequestMail, sendPersonInChargeNewVacationRequestMail } from "../helpers/mail.helper";
import { departments } from "../models/departments";
import { users } from "../models/users";
import { vacation_balances } from "../models/vacation_balances";
import { vacation_requests } from "../models/vacation_requests";
import { Request, Response } from "express";

export const createVacation = async (req: Request, res: Response) => {
    try {
        const { start_date, end_date, user_id, total_days, reason } = req.body;

        const personInCharge = await users.findByPk(user_id);
        if (!personInCharge) {
            return res.status(200).json({ message: "Person in charge not found" });
        }
        
        const vacation = await vacation_requests.create({
            start_date,
            end_date,
            user_id,
            total_days,
            status: "pending",
            reason,
        });

        await sendPersonInChargeNewVacationRequestMail(personInCharge.dataValues.email, vacation.user);
        res.status(201).json(vacation);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating vacation", error });
    }
};

export const getAllVacations = async (req: Request, res: Response) => {
    try {
        const vacations = await vacation_requests.findAll({
            include: [
                {
                    model: users,
                    as: 'user',
                    attributes: ["full_name", "email", "username", "position", "department_id", "phone", "join_date"],
                    include: [
                        {
                            model: departments,
                            as: 'department',
                            attributes: ["name"],
                        },
                        {
                            model: vacation_balances,
                            as: 'vacation_balances',
                            attributes: ["available_days", "used_days"],
                        },
                    ],
                },
            ],
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const deleteVacation = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const vacation = await vacation_requests.findByPk(id as string);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        await vacation.destroy();
        res.status(200).json({ message: "Vacation deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting vacation", error });
    }
};

export const updateVacation = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const { start_date, end_date, reason, total_days } = req.body;
        const vacation = await vacation_requests.findByPk(id as string);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating vacation", error });
    }
};

export const getVacationBalance = async (req: Request, res: Response) => {
    try {
        const authUser = (req as any).user as users;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }

        const balance = await vacation_balances.findOne({
            where: {
                user_id: userId,
            },
        });
        if (!balance) {
            return res.status(404).json({ message: "Balance not found" });
        }
        res.status(200).json(balance);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching balance", error });
    }
};

export const checkVacationElegibility = async (req: Request, res: Response) => {
    try {
        const authUser = (req as any).user as users;
        const userId = authUser?.dataValues?.id;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized: missing user context" });
        }

        const user = await users.findByPk(userId);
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching balance", error });
    }
}

export const getVacationById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const vacation = await vacation_requests.findByPk(id as string);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        res.status(200).json(vacation);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacation", error });
    }
};

export const getVacationsByUserId = async (req: Request, res: Response) => {
    try {
        const userIdParam = (req.params as any).user_id ?? (req.params as any).id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests.findAll({
            where: {
                user_id: userId,
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const getActiveVacationsByUserId = async (req: Request, res: Response) => {
    try {
        const userIdParam = (req.params as any).user_id ?? (req.params as any).id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "active",
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const getPendingVacationsByUserId = async (req: Request, res: Response) => {
    try {
        const userIdParam = (req.params as any).user_id ?? (req.params as any).id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "pending",
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const getApprovedVacationsByUserId = async (req: Request, res: Response) => {
    try {
        const userIdParam = (req.params as any).user_id ?? (req.params as any).id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "approved",
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const getRejectedVacationsByUserId = async (req: Request, res: Response) => {
    try {
        const userIdParam = (req.params as any).user_id ?? (req.params as any).id;
        const userId = Number(userIdParam);
        if (!userId || Number.isNaN(userId)) {
            return res.status(400).json({ message: "Invalid user id" });
        }
        const vacations = await vacation_requests.findAll({
            where: {
                user_id: userId,
                status: "denied",
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
};

export const acceptVacation = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = (req as any).user as users;
        const vacation = await vacation_requests.findByPk(id as string);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }

        if (user.dataValues.id === vacation.user.person_in_charge_id) {
            await vacation.update({
                status: "preapproved",
                reviewed_by: user.dataValues.id,
            })
            const personInCharge = await users.findByPk(vacation.user.person_in_charge_id);
            if (!personInCharge) {
                return res.status(200).json({ message: "Person in charge not found" });
            }
            const humanResourcesActive = await users.findAll({
                where: {
                    role_id: 2,
                    active: 1,
                }
            })
            await aproveNewVacationRequestMail(personInCharge, vacation.user, humanResourcesActive);
        } else if (user.dataValues.id !== vacation.user.person_in_charge_id && user.dataValues.role_id === 2) {
            await vacation.update({
                status: "approved",
                reviewed_by: user.dataValues.id,
            });

            // Update user's balance
            const userBalance = await vacation_balances.findOne({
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
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error accepting vacation", error });
    }
};

export const rejectVacation = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = (req as any).user as users;

        const vacation = await vacation_requests.findByPk(id as string);
        if (!vacation) {
            return res.status(404).json({ message: "Vacation not found" });
        }
        await vacation.update({
            status: "denied",
            reviewed_by: user.dataValues.id,
        });
        res.status(200).json(vacation);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error rejecting vacation", error });
    }
};

export const getPendingVacations = async (req: Request, res: Response) => {
    try {
        const vacations = await vacation_requests.findAll({
            where: {
                status: "pending",
            },
        });
        res.status(200).json(vacations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching vacations", error });
    }
}
