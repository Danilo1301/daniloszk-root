import { ptbrDateToTime } from "../services/utils";
import type { IOrder } from "../types/IOrder";

export const dummyOrders: IOrder[] =
[
    {
        id: 1,
        contentData: "Pediu 2 garrafas\nPagou as duas garrafas",
        isClosed: true,
        createdAt: ptbrDateToTime("13/05/2026"),
        schedule: {
            type: "date",
            dueTo: ptbrDateToTime("14/05/2026")
        }
    }
];
