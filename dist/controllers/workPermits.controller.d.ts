import { Request, Response } from "express";
export declare const createWorkPermit: (req: Request, res: Response) => Promise<void>;
export declare const getAllWorkPermits: (req: Request, res: Response) => Promise<void>;
export declare const getWorkPermitById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getWorkPermitsByUserId: (req: Request, res: Response) => Promise<void>;
export declare const getActiveWorkPermitsByUserId: (req: Request, res: Response) => Promise<void>;
export declare const getPendingWorkPermitsByUserId: (req: Request, res: Response) => Promise<void>;
export declare const getApprovedWorkPermitsByUserId: (req: Request, res: Response) => Promise<void>;
export declare const getRejectedWorkPermitsByUserId: (req: Request, res: Response) => Promise<void>;
export declare const updateWorkPermit: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteWorkPermit: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const acceptWorkPermit: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const rejectWorkPermit: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=workPermits.controller.d.ts.map