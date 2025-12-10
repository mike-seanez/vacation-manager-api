import { Request, Response } from "express";
export declare const createHoliday: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAllHolidays: (req: Request, res: Response) => Promise<void>;
export declare const deleteHoliday: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getHolidayById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateHoliday: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=holiday.controller.d.ts.map