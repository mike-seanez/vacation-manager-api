"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BlogController = __importStar(require("../controllers/blog.controller"));
const jwt_strategy_1 = require("../auth/strategies/jwt.strategy");
const blogRouter = (0, express_1.Router)();
const blogRoutes = (baseRouter) => {
    baseRouter.use('/blog', blogRouter);
    // TODO: add jwt middleware and admin - hr permission
    blogRouter.post("/create", jwt_strategy_1.jwtRequired, BlogController.createBlogEntry);
    blogRouter.get("/all", jwt_strategy_1.jwtRequired, BlogController.getAllBlogEntries);
    blogRouter.get("/:id", jwt_strategy_1.jwtRequired, BlogController.getBlogEntryById);
    blogRouter.put("/update/:id", jwt_strategy_1.jwtRequired, BlogController.updateBlogEntry);
    blogRouter.delete("/delete/:id", jwt_strategy_1.jwtRequired, BlogController.deleteBlogEntry);
};
exports.default = blogRoutes;
//# sourceMappingURL=blog.routes.js.map