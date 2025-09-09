import TicketForm from "@/app/(components)/TicketForm";

const getTicketById = async (id) => {
  const res = await fetch(`http://localhost:3000/api/Tickets/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch ticket');
  }
  return res.json();
}

const TicketPage = async ({ params }) => {
  const { id } = await params;
  const EDITMODE = id === "new" ? false : true;
  let updateTicketData = {};

  if (EDITMODE) {
    updateTicketData = await getTicketById(id);
    updateTicketData = updateTicketData.ticket;
  } else{
    updateTicketData = {
      _id: "new"
    }
  }
  console.log(EDITMODE, updateTicketData)
  return (
    <TicketForm ticket={updateTicketData}/>
  )
}

export default TicketPage;