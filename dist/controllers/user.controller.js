"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.newUsersThisMonth = exports.getAllUsers = exports.registerUser = void 0;
const users_1 = require("../models/users");
const bcrypt_1 = __importDefault(require("bcrypt"));
const bcryptHash_generator_1 = require("../auth/bcryptHash.generator");
const sequelize_1 = require("sequelize");
const vacation_balances_1 = require("../models/vacation_balances");
const registerUser = async (req, res) => {
    console.log('Enter the funct');
    try {
        const { employee_id, full_name, email, username, password, join_date, position, department_id, phone, address, role_id } = req.body;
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
            }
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
        const { employee_id, full_name, email, username, password, join_date, position, department_id, phone, address, role_id } = req.body;
        const user = await users_1.users.findByPk(id);
        if (!user || !user.active) {
            return res.status(404).json({ message: "User not found" });
        }
        user.employee_id = employee_id;
        user.full_name = full_name;
        user.email = email;
        user.username = username;
        user.password = password ? await bcrypt_1.default.hash(password, 10) : user.password;
        user.join_date = join_date;
        user.position = position;
        user.department_id = department_id;
        user.phone = phone;
        user.address = address;
        user.role_id = role_id;
        await user.save();
        res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user.id,
                employee_id: user.employee_id,
                full_name: user.full_name,
                email: user.email,
                username: user.username,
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
        if (!user || !user.active) {
            return res.status(404).json({ message: "User not found" });
        }
        user.active = 0;
        await user.save();
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting user", error });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=user.controller.js.map