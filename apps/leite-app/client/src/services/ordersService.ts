import type { ICreateOrderBody } from "../types/ICreateOrderBody";
import type { IOrder } from "../types/IOrder";
import { apiFetch } from "./api";

export async function updateOrder(
    order: IOrder
)
{
    return apiFetch(
        `/orders/${order.id}`,
        {
            method: "PUT",
            body: JSON.stringify(order)
        }
    );
}

export async function createOrder(body: ICreateOrderBody)
{
    try {
        const response = await apiFetch(
            "/orders",
            {
                method: "POST",

                body: JSON.stringify(body)
            }
        );

        return response.order as IOrder;
    } catch (error) {
        throw error;
    }
}

export async function getOrders()
{
    const response =
        await apiFetch("/orders");

    return response.orders as IOrder[];
}

export async function loadOrder(id: number)
{
    const response = await apiFetch("/orders/" + id);

    return response.order as IOrder;
}

export async function deleteOrder(id: number)
{
    return apiFetch(
        `/orders/${id}`,
        {
            method: "DELETE"
        }
    );
}