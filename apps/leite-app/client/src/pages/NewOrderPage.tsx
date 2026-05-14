import { useState } from "react";

import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Stack from "react-bootstrap/Stack";

import { useNavigate } from "react-router-dom";

import ConfirmModal from "../components/ConfirmModal";
import { dummyOrders } from "../data/dummyOrders";;
import { createOrder } from "../services/ordersService";
import { inputDateToTime } from "../services/utils";

export default function NewOrderPage()
{
    const navigate = useNavigate();

    const [content, setContent] =
        useState("");

    const [dueTo, setDueTo] =
        useState("");

    const [showSaveModal, setShowSaveModal] =
        useState(false);

    async function handleSave()
    {
        try {
            const order = await createOrder({
                contentData: content,
                dueTo: inputDateToTime(dueTo)
            });
            
            dummyOrders.push(order);

            navigate("/");
        } catch (error) {
            alert(error);
        }

    }

    return (
        <>
            <Container className="py-5">

                <Card>

                    <Card.Body>

                        <Stack gap={4}>

                            <div>

                                <h1>
                                    Novo Pedido
                                </h1>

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
                                    Prazo
                                </h5>

                                <Form.Control
                                    type="date"
                                    value={dueTo}
                                    onChange={event =>
                                    {
                                        setDueTo(
                                            event.target.value
                                        );
                                    }}
                                />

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

                                    disabled={
                                        !content
                                        || !dueTo
                                    }
                                >
                                    Criar Pedido
                                </Button>

                            </Stack>

                        </Stack>

                    </Card.Body>

                </Card>

            </Container>

            <ConfirmModal
                show={showSaveModal}
                title="Criar pedido"
                message="Deseja criar este pedido?"
                confirmText="Criar"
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
        </>
    );
}