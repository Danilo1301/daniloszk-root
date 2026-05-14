export type OrderSchedule =
{
    type: "date";
    dueTo: number;
}
|
{
    type: "weekly";
    weekday: number;
};

export interface IOrder
{
    id: number;
    contentData: string;
    isClosed: boolean;
    createdAt: number;
    schedule: OrderSchedule;
}