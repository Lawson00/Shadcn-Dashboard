import { Payment, columns } from "./columns";
import { DataTable } from "./data-table";

const getData = async (): Promise<Payment[]> => {
  return [
    {
      id: "021",
      amount: 134,
      status: "pending",
      username: "John Doe",
      email: "johndec@gamil.com",
    },
    {
      id: "026",
      amount: 124,
      status: "success",
      username: "Jane Doe",
      email: "janedoe@gamil.com",
    },
    {
      id: "083",
      amount: 167,
      status: "success",
      username: "Mike Galloway",
      email: "mikegalloway@gamil.com",
    },
    {
      id: "054",
      amount: 156,
      status: "failed",
      username: "Minerva Robinson",
      email: "minervarobinson@gamil.com",
    },
    {
      id: "095",
      amount: 134,
      status: "pending",
      username: "John Doe",
      email: "johndec@gamil.com",
    },
    {
      id: "106",
      amount: 173,
      status: "success",
      username: "Raymong Murray",
      email: "raymondmurray@gamil.com",
    },
    {
      id: "070",
      amount: 843,
      status: "success",
      username: "Adam Sherman",
      email: "adamsherman@gamil.com",
    },
    {
      id: "038",
      amount: 914,
      status: "pending",
      username: "Anne Crus",
      email: "annecruz@gamil.com",
    },
  ];
};

const PaymentsPage = async () => {
  const data = await getData();
  return (
    <div>
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default PaymentsPage;
