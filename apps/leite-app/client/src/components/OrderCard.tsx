import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

import type { IOrder } from "../types/IOrder";
import { useNavigate } from "react-router-dom";
import { formatOrderSchedule } from "../services/utils";

interface Props
{
    order: IOrder;
}

export default function OrderCard(
{
    order
}: Props)
{
    const navigate = useNavigate();

    function handleClick()
    {
        navigate(`/orders/${order.id}`);
    }
    
    return (
        <Card
            bg={order.isClosed ? "dark" : "light"}
            text={order.isClosed ? "light" : "dark"}
            className="mb-3"
            style={{
                opacity: order.isClosed
                    ? 0.3
                    : 1
            }}
            onClick={handleClick}
        >
            <Card.Body>

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <div>
                        <Card.Title>
                            Pedido #{order.id}
                        </Card.Title>
                    </div>

                    <Badge
                        bg={
                            order.isClosed
                                ? "danger"
                                : "success"
                        }
                    >
                        {
                            order.isClosed
                                ? "Fechado"
                                : "Aberto"
                        }
                    </Badge>

                </div>

                <Card.Text>
                    {order.contentData}
                </Card.Text>

                <small className="">
                    Para {formatOrderSchedule(order)}
                </small>

            </Card.Body>
        </Card>
    );
}