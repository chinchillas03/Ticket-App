import React from "react";
import DeleteBlock from "./DeleteBlock";
import PriorityDisplay from "./PriorityDisplay";
import ProgressDisplay from "./ProgressDisplay";
import StatusDisplay from "./StatusDisplay";
import Link from "next/link";

export default function TicketCard({ ticket }) {

    const formatTimestamp = (timestamp) => {
        const options = {
            year: "numeric",
            month: "2-digit",
            day: "numeric",
            hour: "2-digit",
            minute: "numeric",
            hour12: true,
        }
        const date = new Date(timestamp)
        const formatedDate = date.toLocaleDateString("en-US", options)

        return formatedDate;
    }

    return (
        <div className="flex flex-col bg-[#47566a] hover:bg-[#4f5e74] rounded-md shadow-lg p-3 m-2">
            <div className="flex mb-3">
                <PriorityDisplay priority={ticket.priority} />
                <div className="ml-auto">
                    <DeleteBlock id={ticket._id} />
                </div>
            </div>
            <Link href={`/TicketPage/${ticket._id}`} style={{display: "contents"}}>
                <h4>{ticket.title}</h4>
                <hr className="h-px border-0 bg-[#2b3441] mb-2" />
                <p className="whitespace-pre-wrap">
                    {ticket.description}
                </p>
                <div className="flex-grow">

                </div>
                <div className="flex mt-2 ">
                    <div className="flex flex-col">
                        <p className="text-xs my-1">{formatTimestamp(ticket.createdAt)}</p>
                        <ProgressDisplay progress={ticket.progress} />
                    </div>
                    <div className="ml-auto flex items-end">
                        <StatusDisplay status={ticket.status} />
                    </div>
                </div>
            </Link>
        </div>
    );
}
