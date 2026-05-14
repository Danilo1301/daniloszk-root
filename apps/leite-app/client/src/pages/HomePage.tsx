import { Container } from "react-bootstrap";
import type { IOrder } from "../types/IOrder";
import OrderCard from "../components/OrderCard";
import Cookies from "js-cookie";
import { COOKIE_NAME, openCookieAuthPromp } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { compareIsToday, getToday } from "../services/utils";
import { useEffect, useState } from "react";
import { getOrders } from "../services/ordersService";

export default function HomePage()
{
    const [orders, setOrders] = useState<IOrder[]>([]);

    const [loading, setLoading] = useState(true);
    //

    useEffect(() =>
    {
        async function loadOrders()
        {
            try
            {
                const response =
                    await getOrders();

                setOrders(response);
            }
            catch (error)
            {
                console.error(error);
            }
            finally
            {
                setLoading(false);
            }
        }

        loadOrders();

    }, []);

    //

    const today = getToday();

    const authKey = Cookies.get(COOKIE_NAME);

    const todayOrders: IOrder[] = [];

    const openOrders: IOrder[] = [];

    const closedOrders: IOrder[] = [];

    for (const order of orders)
    {
        const isToday = compareIsToday(order.dueTo);

        console.log(order.dueTo, today);

        if (isToday)
        {
            todayOrders.push(order);

            continue;
        }

        if (order.isClosed)
        {
            closedOrders.push(order);

            continue;
        }

        openOrders.push(order);
    }

    const navigate = useNavigate();

    const handleClickAuth = function() {
        openCookieAuthPromp();
    };

    const handleClickNewOrder = function() {
        navigate("/newOrder");
    }

    if(loading)
    {
        return <></>
    }

    return (
        <Container className="py-4">

            <h1 className="mb-4">
                Pedidos
            </h1>

            { authKey && <button onClick={handleClickNewOrder}>Novo pedido</button> }
            { <button onClick={handleClickAuth}>Autenticar</button> }

            {/* PARA HOJE */}

            {todayOrders.length > 0 &&
            (
                <>
                    <h3 className="mb-3">
                        Para Hoje
                    </h3>

                    {todayOrders.map(order =>
                    (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))}
                </>
            )}

            {/* ABERTOS */}

            {openOrders.length > 0 &&
            (
                <>
                    <h3 className="mt-5 mb-3">
                        Abertos
                    </h3>

                    {openOrders.map(order =>
                    (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))}
                </>
            )}

            {/* FECHADOS */}

            {closedOrders.length > 0 &&
            (
                <>
                    <h3 className="mt-5 mb-3 text-secondary">
                        Fechados
                    </h3>

                    {closedOrders.map(order =>
                    (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))}
                </>
            )}

        </Container>
    );
}