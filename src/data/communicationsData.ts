/**
 * Sample notifications and messages for the Studio Calanque account.
 * Replace these with a real feed once the app is wired to a backend.
 */
const notificationsData = [
  {
    id: 1,
    type: "expense",
    title: "New Expense",
    message: "Studio supplies at Papeterie du Vieux-Port — 128 €.",
    date: "2026-08-03",
    read: false,
  },
  {
    id: 2,
    type: "income",
    title: "Invoice Paid",
    message: "Invoice SC-2026-041 settled by Marina Cassis — 4 500 €.",
    date: "2026-08-05",
    read: false,
  },
  {
    id: 3,
    type: "budget",
    title: "Budget Alert",
    message: "The software subscriptions budget is 12% over for August.",
    date: "2026-08-09",
    read: false,
  },
  {
    id: 4,
    type: "reminder",
    title: "Bill Reminder",
    message: "Studio rent (rue des Catalans) is due in 3 days.",
    date: "2026-08-14",
    read: true,
  },
  {
    id: 5,
    type: "savings",
    title: "Savings Goal Progress",
    message: "The equipment fund has reached 50% of its 10 000 € target.",
    date: "2026-08-18",
    read: true,
  },
  {
    id: 6,
    type: "balance",
    title: "Account Balance",
    message: "Studio current account balance is 18 940 €.",
    date: "2026-08-21",
    read: true,
  },
  {
    id: 7,
    type: "investing",
    title: "Investment Alert",
    message: "Your index fund position has reached its target price.",
    date: "2026-08-23",
    read: true,
  },
];

const messagesData = [
  {
    id: 1,
    sender: "Marina Cassis",
    content:
      "Thanks for the brand refresh — the 4 500 € balance was transferred this morning.",
    timestamp: "2026-08-05 14:30:00",
    read: false,
  },
  {
    id: 2,
    sender: "Cabinet Rivage",
    content:
      "Reminder: the quarterly VAT declaration for the studio is due on 15 September.",
    timestamp: "2026-08-04 10:15:00",
    read: false,
  },
  {
    id: 3,
    sender: "Banque du Littoral",
    content: "Your business card statement of 1 240 € is due on 20 August.",
    timestamp: "2026-08-03 18:45:00",
    read: true,
  },
  {
    id: 4,
    sender: "Cabinet Rivage",
    content:
      "Good news — the studio portfolio gained 10% over the past quarter.",
    timestamp: "2026-07-30 09:20:00",
    read: true,
  },
  {
    id: 5,
    sender: "Banque du Littoral",
    content: "A new card transaction of 89 € was made at Atelier Papier.",
    timestamp: "2026-07-28 15:55:00",
    read: true,
  },
];

export { notificationsData, messagesData };
