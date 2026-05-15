import { BusinessHours, Weekday } from "../types";

export function getWeekday(bookingDate: string) {
    return new Date(bookingDate).toLocaleString("en-US", { weekday: "long" }).toLowerCase() as Weekday;
}

export function isBusinessOpen(businessHour: BusinessHours, weekDay: Weekday, bookingDate: string) {
    if (!businessHour || !businessHour[weekDay]) return false;

    const daySchedule = businessHour[weekDay];
    if (!daySchedule || !daySchedule.open || !daySchedule.close) return false;

    const date = new Date(bookingDate);

    const hour = date.getHours().toString().padStart(2, "0");
    const minute = date.getMinutes().toString().padStart(2, "0");
    const bookingTime = `${hour}:${minute}`;

    return bookingTime >= daySchedule.open && bookingTime < daySchedule.close;
}

export function hasEnoughTime(businessHour: BusinessHours, weekDay: Weekday, bookingDate: string, duration: number) {
    const daySchedule = businessHour[weekDay];
    if (!daySchedule || !daySchedule.close) return false;

    const [cHour, cMin] = daySchedule.close.split(":").map(Number);
    const closingInMinutes = cHour * 60 + cMin;

    const date = new Date(bookingDate);
    const bookingInMinutes = date.getHours() * 60 + date.getMinutes();

    return bookingInMinutes + duration <= closingInMinutes;
}
