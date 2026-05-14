import type { IOrder } from "../types/IOrder";

export function formatDate(
    value: number
)
{
    const date =
        new Date(value);

    return date.toLocaleDateString(
        "pt-BR"
    );
}

export function getToday()
{
    const now =
        new Date();

    now.setHours(0, 0, 0, 0);

    return now.getTime();
}

export function ptbrDateToTime(
    value: string
)
{
    const [
        day,
        month,
        year
    ] = value.split("/");

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).getTime();
}

export function isOrderForToday(
    order: IOrder
)
{
    const today = new Date();

    console.log(order);

    const schedule = order.schedule;

    // Data específica
    if (schedule.type === "date")
    {
        return compareIsToday(
            schedule.dueTo
        );
    }

    // Semanal
    if (schedule.type === "weekly")
    {
        return (
            today.getDay()
            === schedule.weekday
        );
    }

    return false;
}

export function compareIsToday(
    timestamp: number
)
{
    const date =
        new Date(timestamp);

    const today =
        new Date();

    return (
        date.getDate()
            === today.getDate()

        &&

        date.getMonth()
            === today.getMonth()

        &&

        date.getFullYear()
            === today.getFullYear()
    );
}

export function inputDateToTime(value: string)
{
    const [
        year,
        month,
        day
    ] = value.split("-");

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).getTime();
}

export function formatOrderSchedule(
    order: IOrder
)
{
    const schedule = order.schedule;

    if (schedule.type === "date")
    {
        return new Date(
            schedule.dueTo
        ).toLocaleDateString("pt-BR");
    }

    const weekdays =
    [
        "Domingo",
        "Segunda",
        "Terça",
        "Quarta",
        "Quinta",
        "Sexta",
        "Sábado"
    ];

    return `Toda ${weekdays[schedule.weekday]}`;
}