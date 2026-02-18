"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.newUsersThisMonth = exports.getAllUsers = exports.registerUser = void 0;
const users_1 = require("../models/users");
const bcryptHash_generator_1 = require("../auth/bcryptHash.generator");
const sequelize_1 = require("sequelize");
const vacation_balances_1 = require("../models/vacation_balances");
const registerUser = async (req, res) => {
    try {
        const { employee_id, full_name, email, username, password, join_date, position, department_id, phone, address, role_id, person_in_charge_id, } = req.body;
        const hashedPassword = await (0, bcryptHash_generator_1.generateHashFromString)(password);
        const newUser = await users_1.users.create({
            employee_id,
            full_name,
            email,
            username,
            password: hashedPassword,
            join_date,
            position,
            department_id,
            phone,
            address,
            role_id,
            person_in_charge_id,
        });
        const today = new Date();
        const jd = new Date(join_date);
        let years = today.getFullYear() - jd.getFullYear();
        const anniversary = new Date(today.getFullYear(), jd.getMonth(), jd.getDate());
        if (today < anniversary) {
            years -= 1;
        }
        if (years < 0) {
            years = 0;
        }
        let availableDays = 0;
        if (years >= 1) {
            if (years === 1) {
                availableDays = 12;
            }
            else if (years === 2) {
                availableDays = 14;
            }
            else if (years === 3) {
                availableDays = 16;
            }
            else if (years === 4) {
                availableDays = 18;
            }
            else {
                availableDays = 18 + 2 * Math.floor((years - 4) / 5);
            }
        }
        await vacation_balances_1.vacation_balances.create({
            user_id: newUser.id,
            year: today.getFullYear(),
            available_days: availableDays,
        });
        res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser.id,
                employee_id: newUser.employee_id,
                full_name: newUser.full_name,
                email: newUser.email,
                username: newUser.username,
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating user", error });
    }
};
exports.registerUser = registerUser;
const getAllUsers = async (req, res) => {
    try {
        const response = await users_1.users.findAll({
            attributes: {
                exclude: ["password"],
            },
            where: {
                active: true,
            },
            include: [
                {
                    model: vacation_balances_1.vacation_balances, as: 'vacation_balances',
                    attributes: ["year", "available_days"],
                },
            ],
        });
        res.status(200).json(response);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching users", error });
    }
};
exports.getAllUsers = getAllUsers;
const newUsersThisMonth = async (req, res) => {
    try {
        const response = await users_1.users.findAll({
            attributes: {
                exclude: ["password"],
            },
            where: {
                active: true,
                join_date: {
                    [sequelize_1.Op.gte]: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                },
            }
        });
        res.status(200).json(response.length);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching users", error });
    }
};
exports.newUsersThisMonth = newUsersThisMonth;
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await users_1.users.findByPk(id, {
            attributes: {
                exclude: ["password"],
            },
        });
        if (!user || !user.dataValues.active) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching user", error });
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { employee_id, full_name, email, username, join_date, position, department_id, phone, address, role_id, person_in_charge_id, } = req.body;
        const user = await users_1.users.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const updates = {};
        if (employee_id !== undefined)
            updates.employee_id = employee_id;
        if (full_name !== undefined)
            updates.full_name = full_name;
        if (email !== undefined)
            updates.email = email;
        if (username !== undefined)
            updates.username = username;
        if (join_date !== undefined) {
            const jd = new Date(join_date);
            updates.join_date = isNaN(jd.getTime()) ? join_date : jd.toISOString().split('T')[0];
        }
        if (position !== undefined)
            updates.position = position;
        if (department_id !== undefined)
            updates.department_id = Number(department_id);
        if (phone !== undefined)
            updates.phone = phone;
        if (address !== undefined)
            updates.address = address;
        if (role_id !== undefined)
            updates.role_id = Number(role_id);
        if (person_in_charge_id !== undefined)
            updates.person_in_charge_id = Number(person_in_charge_id);
        await user.update(updates);
        res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user.getDataValue('id'),
                employee_id: user.getDataValue('employee_id'),
                full_name: user.getDataValue('full_name'),
                email: user.getDataValue('email'),
                username: user.getDataValue('username'),
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating user", error });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await users_1.users.findByPk(id);
        if (!user || !user.getDataValue('active')) {
            return res.status(404).json({ message: "User not found" });
        }
        await user.update({ active: 0 });
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting user", error });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=user.controller.js.map