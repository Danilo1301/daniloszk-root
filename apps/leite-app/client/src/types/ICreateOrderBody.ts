import type { OrderSchedule } from "./IOrder";

export interface ICreateOrderBody
{
    contentData?: string;
    schedule?: OrderSchedule;
}