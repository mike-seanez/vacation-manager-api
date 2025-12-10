import { Router } from "express";
import * as BlogController from '../controllers/blog.controller';
import { jwtRequired } from '../auth/strategies/jwt.strategy';

const blogRouter = Router();

const blogRoutes = (baseRouter: Router) => {
    baseRouter.use('/blog', blogRouter);

    // TODO: add jwt middleware and admin - hr permission
    blogRouter.post("/create", jwtRequired, BlogController.createBlogEntry);
    blogRouter.get("/all", jwtRequired, BlogController.getAllBlogEntries);
    blogRouter.get("/:id", jwtRequired, BlogController.getBlogEntryById);
    blogRouter.put("/update/:id", jwtRequired, BlogController.updateBlogEntry);
    blogRouter.delete("/delete/:id", jwtRequired, BlogController.deleteBlogEntry);

}


export default blogRoutes;
