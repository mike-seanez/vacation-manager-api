import { Request, Response } from "express";
export declare const createBlogEntry: (req: Request, res: Response) => Promise<void>;
export declare const getAllBlogEntries: (req: Request, res: Response) => Promise<void>;
export declare const getBlogEntryById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateBlogEntry: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteBlogEntry: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=blog.controller.d.ts.map