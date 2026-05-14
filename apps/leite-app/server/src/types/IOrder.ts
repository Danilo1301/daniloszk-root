export interface IOrder
{
    id: number;
    contentData: string;
    isClosed: boolean;
    createdAt: number;
    dueTo: number;
}