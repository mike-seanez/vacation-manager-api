import { Request, Response } from "express";
export declare const createVacation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAllVacations: (req: Request, res: Response) => Promise<void>;
export declare const deleteVacation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateVacation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getVacationBalance: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const checkVacationElegibility: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getVacationById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getVacationsByUserId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getActiveVacationsByUserId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getPendingVacationsByUserId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getApprovedVacationsByUserId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getRejectedVacationsByUserId: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const acceptVacation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const rejectVacation: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getPendingVacations: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=vacation.controller.d.ts.map