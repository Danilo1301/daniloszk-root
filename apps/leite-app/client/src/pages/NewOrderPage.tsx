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

    const [scheduleType, setScheduleType] =
        useState<"date" | "weekly">("date");

    const [weekday, setWeekday] =
        useState(3);

    async function handleSave()
    {
        try {
            const schedule =
                scheduleType === "date"
                    ? {
                        type: "date" as const,
                        dueTo: inputDateToTime(dueTo)
                    }
                    : {
                        type: "weekly" as const,
                        weekday: weekday
                    };

            const order = await createOrder({
                contentData: content,
                schedule: schedule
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

                                {
                                    scheduleType === "date"
                                    ? (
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
                                    )
                                    : (
                                        <Form.Select
                                            value={weekday}
                                            onChange={event =>
                                            {
                                                setWeekday(
                                                    Number(event.target.value)
                                                );
                                            }}
                                        >
                                            <option value={0}>
                                                Domingo
                                            </option>

                                            <option value={1}>
                                                Segunda
                                            </option>

                                            <option value={2}>
                                                Terça
                                            </option>

                                            <option value={3}>
                                                Quarta
                                            </option>

                                            <option value={4}>
                                                Quinta
                                            </option>

                                            <option value={5}>
                                                Sexta
                                            </option>

                                            <option value={6}>
                                                Sábado
                                            </option>
                                        </Form.Select>
                                    )
                                }
                                
                                <Form.Select
                                    value={scheduleType}
                                    onChange={event =>
                                    {
                                        setScheduleType(
                                            event.target.value as any
                                        );
                                    }}
                                >
                                    <option value="date">
                                        Data específica
                                    </option>

                                    <option value="weekly">
                                        Toda semana
                                    </option>
                                </Form.Select>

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
                                        || (
                                            scheduleType === "date"
                                            && !dueTo
                                        )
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