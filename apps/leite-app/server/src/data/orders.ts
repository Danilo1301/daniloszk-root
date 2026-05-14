import path from "path";
import { IOrder, OrderSchedule } from "../types/IOrder";
import { ptbrDateToTime } from "../utils/utils";
import { ORDERS_FILE_PATH } from "../utils/paths";
import fs from "fs";

export const orders: IOrder[] =
[
    // {
    //     id: 1,
    //     contentData: "Pediu 2 garrafas\nPagou as duas garrafas",
    //     isClosed: true,
    //     createdAt: ptbrDateToTime("13/05/2026"),
    //     dueTo: ptbrDateToTime("14/05/2026")
    // }
];

export function createOrder(content: string, schedule: OrderSchedule)
{
    const id =
        orders.length > 0
            ? orders[orders.length - 1].id + 1
            : 1;

    const order: IOrder =
    {
        id: id,
        contentData: content,
        isClosed: false,
        createdAt: Date.now(),
        schedule: schedule
    };

    orders.push(order);

    saveOrders();

    return order;
}

export function saveOrders()
{
    const directory = path.dirname(ORDERS_FILE_PATH);

    if (!fs.existsSync(directory))
    {
        fs.mkdirSync(directory, {recursive: true});
    }

     fs.writeFileSync(ORDERS_FILE_PATH,
        JSON.stringify(
            orders,
            null,
            4
        )
    );

    console.log(
        `Saved ${orders.length} orders`
    );
}

export function loadOrders()
{
    if (!fs.existsSync(ORDERS_FILE_PATH))
    {
        console.log(
            "Orders file not found"
        );

        saveOrders();

        return;
    }

    const json =
        fs.readFileSync(
            ORDERS_FILE_PATH,
            "utf-8"
        );

    const loadedOrders =
        JSON.parse(json) as IOrder[];

    orders.length = 0;

    orders.push(...loadedOrders);

    console.log(
        `Loaded ${orders.length} orders`
    );
}