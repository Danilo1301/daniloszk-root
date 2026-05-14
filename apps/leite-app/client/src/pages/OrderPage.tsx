import { useEffect, useState } from "react";

import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Stack from "react-bootstrap/Stack";

import { useNavigate, useParams } from "react-router-dom";

import ConfirmModal from "../components/ConfirmModal";
import { deleteOrder, loadOrder, updateOrder } from "../services/ordersService";
import type { IOrder } from "../types/IOrder";
import { formatOrderSchedule } from "../services/utils";

export default function OrderPage()
{
    const navigate = useNavigate();

    const { id } = useParams();

    const [order, setOrder] = useState<IOrder | undefined>(undefined);

    const [content, setContent] = useState(order?.contentData ?? "");

    const [isClosed, setIsClosed] = useState(order?.isClosed ?? false);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [showSaveModal, setShowSaveModal] = useState(false);

   useEffect(() =>
    {
        async function loadCurrentOrder()
        {
            if(id == undefined) return;

            try
            {
                const response = await loadOrder(parseInt(id));

                setOrder(response);
                setIsClosed(response.isClosed);
                setContent(response.contentData);
            }
            catch (error)
            {
                console.error(error);
            }
        }

        loadCurrentOrder();

    }, []);

    if (!order)
    {
        return (
            <Container className="py-5">
                Pedido não encontrado
            </Container>
        );
    }

    async function handleSave()
    {
        if(!order) return;

        order.contentData = content;
        order.isClosed = isClosed;

        try {
            await updateOrder(order);

            navigate("/");
        } catch (error) {
            alert(error);
        }

        console.log("Saved", order);
    }

    async function handleDelete()
    {
        if(id == undefined) return;

        try {
            await deleteOrder(parseInt(id));

            navigate("/");
        } catch (error) {
            alert(error);
        }
    }

    function handleToggleStatus()
    {
        setIsClosed(!isClosed);
    }

    return (
        <>
            <Container className="py-5">

                <Card>

                    <Card.Body>

                        <Stack gap={4}>

                            <div>

                                <h1>
                                    Pedido #{order.id}
                                </h1>

                                <p className="text-secondary mb-0">
                                    Prazo: {formatOrderSchedule(order)}
                                </p>

                            </div>

                            <div>

                                <h5 className="mb-2">
                                    Conteúdo
                                </h5>

                                <Form.Control
                                    as="textarea"
                                    rows={8}
                                    value={content}
                                    onChange={event =>
                                    {
                                        setContent(
                                            event.target.value
                                        );
                                    }}
                                />

                            </div>

                            <div>

                                <h5 className="mb-2">
                                    Status
                                </h5>

                                <Button
                                    variant={
                                        isClosed
                                            ? "danger"
                                            : "success"
                                    }
                                    onClick={handleToggleStatus}
                                >
                                    {
                                        isClosed
                                            ? "Fechado"
                                            : "Aberto"
                                    }
                                </Button>

                            </div>

                            <Stack
                                direction="horizontal"
                                gap={3}
                            >

                                <Button
                                    variant="primary"
                                    onClick={() =>
                                    {
                                        setShowSaveModal(true);
                                    }}
                                >
                                    Salvar
                                </Button>

                                <Button
                                    variant="danger"
                                    onClick={() =>
                                    {
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    Deletar
                                </Button>

                            </Stack>

                        </Stack>

                    </Card.Body>

                </Card>

            </Container>

            <ConfirmModal
                show={showSaveModal}
                title="Salvar pedido"
                message="Deseja salvar as alterações?"
                confirmText="Salvar"
                confirmVariant="primary"
                onClose={() =>
                {
                    setShowSaveModal(false);
                }}
                onConfirm={() =>
                {
                    setShowSaveModal(false);

                    handleSave();
                }}
            />

            <ConfirmModal
                show={showDeleteModal}
                title="Deletar pedido"
                message={`Deseja deletar o pedido #${order.id}?`}
                confirmText="Deletar"
                confirmVariant="danger"
                onClose={() =>
                {
                    setShowDeleteModal(false);
                }}
                onConfirm={() =>
                {
                    setShowDeleteModal(false);

                    handleDelete();
                }}
            />
        </>
    );
}