export declare class TimesheetDto {
    employeeId: string;
    startDate?: string;
    endDate?: string;
}
export interface TimesheetResult {
    employeeId: string;
    name: string;
    position: string;
    department: string;
    phone: string;
    payrate: number;
    salary_type: string;
    baseSalary: number;
    accountNumber: string;
    work_day: string;
    clock_in: string;
    clock_out: string;
    break_time: string;
    total_worked: string;
    amount_to_pay: number;
}
