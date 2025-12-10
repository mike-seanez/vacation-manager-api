// import sequelize from "../models/init-models";
import { vacation_requests } from "../models/vacation_requests";
import { vacation_balances } from "../models/vacation_balances";
import { users } from "../models/users";
import { roles } from "../models/roles";

(async () => {
    try {
        console.log("🔄 Synchronizing database...");
        // await sequelize.sync({ force: true }); // recrea tablas
        console.log("✅ Database synchronized!");

        // Datos iniciales
        const adminRole = await roles.create({ name: "Administrator", description: "Full access" });
        const hrRole = await roles.create({ name: "Human Resources", description: "Manages employees" });
        const employeeRole = await roles.create({ name: "Collaborator", description: "Regular employee" });

        await users.create({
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
    } catch (error) {
        console.error("❌ Error initializing database:", error);
        process.exit(1);
    }
})();
