import { NextFunction, Request, Response } from 'express';
export declare const jwtMiddleware: any;
export declare const jwtRequired: (req: Request, res: Response, next: NextFunction) => any;
/**
 * Simple middleware to help log the JWT information for endpoints with authentication enabled
 * @param req express.Request object
 * @param _res express.Response object
 * @param next express.NextFunction function
 */
export declare const logJwtInformationMiddleware: (req: Request, _res: Response, next: NextFunction) => void;
export declare enum UserTypes {
    ADMINISTRATOR = 1,
    HUMAN_RESOURCES = 2,
    EMPLOYEE = 3
}
export type ValidUserTypesNames = keyof typeof UserTypes;
/**
 * Returns a middleware that only calls "next" if the current user is of the configured type
 * @param userType string - UserType name that is allowed to execute the current route
 */
export declare const createUserTypeValidatorMiddleware: (userType: ValidUserTypesNames) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=jwt.strategy.d.ts.map