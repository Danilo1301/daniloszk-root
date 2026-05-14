import { ptbrDateToTime } from "../services/utils";
import type { IOrder } from "../types/IOrder";

export const dummyOrders: IOrder[] =
[
    {
        id: 1,
        contentData: "Pediu 2 garrafas\nPagou as duas garrafas",
        isClosed: true,
        createdAt: ptbrDateToTime("13/05/2026"),
        dueTo: ptbrDateToTime("14/05/2026")
    },
    {
        id: 2,
        contentData: "Pediu 4 garrafas",
        isClosed: false,
        createdAt: ptbrDateToTime("13/05/2026"),
        dueTo: ptbrDateToTime("13/05/2026")
    },
    {
        id: 3,
        contentData: "Pediu 1 garrafa",
        isClosed: false,
        createdAt: ptbrDateToTime("13/05/2026"),
        dueTo: ptbrDateToTime("14/05/2026")
    }
];
