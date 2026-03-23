export declare enum SalaryType {
    HOURLY = "HOURLY",
    BIWEEKLY = "BIWEEKLY"
}
export declare class CreateEmployeeDto {
    name: string;
    email?: string;
    phone?: string;
    department?: string;
    position?: string;
    address?: string;
    hasVisitors?: boolean;
    payrate?: number;
    salary_type?: SalaryType;
    baseSalary?: number;
    accountNumber?: string;
}
