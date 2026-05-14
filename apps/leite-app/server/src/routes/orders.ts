import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { createOrder, orders, saveOrders } from "../data/orders";
import { ICreateOrderBody } from "../types/ICreateOrderBody";
import { IOrder } from "../types/IOrder";

const router = Router();

router.put("/:id", authMiddleware, (req, res) =>
{
    const order = orders.find(order =>
    {
        return order.id === Number(req.params.id);
    });

    if (!order)
    {
        return res.status(404).json(
        {
            success: false,
            message: "Order not found"
        });
    }

    const body = req.body as IOrder;

    order.contentData = body.contentData;
    order.isClosed = body.isClosed;

    saveOrders();

    return res.json({
        success: true
    });
});

router.get("/:id", (req, res) =>
{
    const order = orders.find(order =>
    {
        return order.id === Number(req.params.id);
    });

    if (!order)
    {
        return res.status(404).json(
        {
            success: false,
            message: "Order not found"
        });
    }

    return res.json(
    {
        success: true,
        order
    });
});

router.get("/", (_, res) =>
    {
        return res.json(
        {
            success: true,
            orders
        });
    }
);

router.post("/", authMiddleware, (req, res) =>
    {
        const body = req.body as ICreateOrderBody;

        const order = createOrder(body.contentData!, body.schedule!);

        return res.json(
        {
            success: true,
            order
        });
    }
);

router.delete("/:id", authMiddleware, (req, res) =>
{
    const index = orders.findIndex(order =>
    {
        return order.id === Number(req.params.id);
    });

    if (index === -1)
    {
        return res.status(404).json(
        {
            success: false,
            message: "Order not found"
        });
    }

    const deletedOrder = orders[index];

    orders.splice(index, 1);

    return res.json(
    {
        success: true
    });
});

export default router;