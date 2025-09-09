import Ticket from "@/app/(models)/ticket";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;
        await Ticket.findByIdAndDelete(id);
        return NextResponse.json(
            { message: "Ticket deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to delete ticket" },
            { status: 500 }
        );
    }
}

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        const ticket = await Ticket.findOne({ _id: id });
        return NextResponse.json({ ticket }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to delete ticket" },
            { status: 500 }
        );
    }
}

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const body = await req.json();
        const ticketData = body.formData;
        const updatedTicket = await Ticket.findByIdAndUpdate(id, {
            ...ticketData
        })
        return NextResponse.json({ message: "Ticket Updated" }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to delete ticket" },
            { status: 500 }
        );
    }
}
