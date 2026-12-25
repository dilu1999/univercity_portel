"use client";

import { DataTable, StatusBadge, type ColumnDef } from "@/src/shared/components";
import { formatCurrency, formatDateTime } from "@/src/shared/utils";
import { usePayments } from "../hooks/use-payments";
import type { Payment } from "../types/payment.types";

const columns: ColumnDef<Payment>[] = [
  {
    key: "invoice",
    header: "Invoice",
    cell: (p) => (
      <div>
        <p className="font-medium text-foreground">{p.invoiceNumber}</p>
        <p className="text-xs text-muted-foreground">{p.transactionRef}</p>
      </div>
    ),
  },
  {
    key: "method",
    header: "Method",
    cell: (p) => (
      <span className="text-xs text-muted-foreground">
        {p.paymentMethod.replaceAll("_", " ")}
      </span>
    ),
  },
  {
    key: "amount",
    header: "Amount",
    cell: (p) => <span className="font-medium">{formatCurrency(p.amountUsd)}</span>,
  },
  {
    key: "paidAt",
    header: "Paid At",
    cell: (p) => (
      <span className="text-xs text-muted-foreground">{formatDateTime(p.paidAt)}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (p) => <StatusBadge status={p.status} />,
  },
];

export function PaymentTable() {
  const { data = [], isLoading } = usePayments();
  return <DataTable data={data} columns={columns} isLoading={isLoading} />;
}
