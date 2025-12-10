"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const users_1 = require("../models/users");
const roles_1 = require("../models/roles");
(async () => {
    try {
        console.log("🔄 Synchronizing database...");
        // await sequelize.sync({ force: true }); // recrea tablas
        console.log("✅ Database synchronized!");
        // Datos iniciales
        const adminRole = await roles_1.roles.create({ name: "Administrator", description: "Full access" });
        const hrRole = await roles_1.roles.create({ name: "Human Resources", description: "Manages employees" });
        const employeeRole = await roles_1.roles.create({ name: "Collaborator", description: "Regular employee" });
        await users_1.users.create({
            full_name: "Admin User",
            email: "admin@company.com",
            username: "admin",
            password: "hashedpassword",
            join_date: new Date().toISOString(),
            role_id: adminRole.id,
            employee_id: "001",
        });
        console.log("🌱 Seed data created successfully!");
        process.exit(0);
    }
    catch (error) {
        console.error("❌ Error initializing database:", error);
        process.exit(1);
    }
})();
//# sourceMappingURL=sync-db.js.map