# How payments work on the Aké website

*A plain-English guide for the Aké team. No technical knowledge needed.*

---

## The short version

1. A customer fills their cart in the **Aké shop** and presses **Pay**.
2. The website sends them to **Paystack**, the payment company. Paystack
   shows a secure payment page.
3. The customer pays there by **card, bank transfer or USSD**.
4. Paystack tells our website "this order is paid".
5. The customer gets a **receipt by email**, and **office@akefestival.org**
   gets an email with everything needed to pack the order.
6. The money goes into **Book Buzz Foundation's Paystack account**, and
   from there to its bank account, as with Book Buzz Foundation's other
   Paystack payments.

Think of Paystack as the **cashier**. Our website is the shop floor: it
shows the items and keeps the list of orders. Paystack takes the money.

---

## Good to know

- **Card details never touch our website.** Customers type them on
  Paystack's own page, so we never see or store them.
- **The website decides the price, not the customer's screen.** Even if
  someone tampers with the price on their screen, they're charged the real
  price.
- **Right now it's in test mode.** Payments are pretend, use fake cards,
  and no real money moves. Every email says **[TEST]**. Never pack an
  order from an email marked [TEST].
- **Only Shop Aké Lagos (prices in ₦) takes payments for now.** Shop Aké
  London says payment isn't switched on yet. That's waiting on a decision
  about how London customers pay.
- **Paystack charges a small fee** on each payment. It's taken before the
  money reaches the account.

---

## The emails

| Email | Who gets it | When |
|---|---|---|
| **"Your Aké order is confirmed"** (the receipt) | the customer | as soon as they've paid |
| **"New order AKE-…"** | office@akefestival.org | at the same moment |
| **"Your payment didn't go through"** | the customer | their card was declined |
| **"You left something in your Aké cart"** | the customer | they started paying but didn't finish (sent once, after 2 hours) |
| **"Your order has been cancelled"** | the customer | still not paid after 24 hours |

All of these come from **office@akefestival.org**. When a customer
replies, the reply lands in office@. When office@ replies to a "New order"
email, the reply goes straight to the customer.

Customers may *also* get a receipt from **Paystack**. That's normal:
Paystack's email confirms the money, and ours confirms the order.

Every order has a number like **AKE-261219-7Q4K**. Ask customers for it
whenever they get in touch.

---

## What happens if…

### …the customer pays successfully?
They see "Thank you, your order is paid" on the website, their cart
empties, and they get the receipt. office@ gets the "New order" email with
their name, phone, address, items and total. **That email is your packing
slip.**

### …their card is declined?
No money is taken. The website says "Your payment didn't go through", and
they get an email with a **Try again** button. Their cart is still there.

### …they start paying, then close the page or change their mind?
Nothing is charged. After 2 hours they get **one** friendly reminder.
After 24 hours the order is cancelled and they get a short "cancelled"
email. Either email has a button that puts their items back in the cart.

### …they pay, but their phone dies or the internet cuts out before they see the "thank you" page?
**They're still covered.** Paystack tells our website directly, so the
order is marked paid and the receipt is sent anyway. As a backup, the
website also checks with Paystack once a day.

### …the customer is charged, but office@ never gets an email?
This should be very rare. Check the **Paystack dashboard → Transactions**
for the payment, and tell the developer (Kelechi) the order number. The
order is also saved in the website's database.

### …the customer says they got two receipts?
One is from Aké, and one may be from Paystack. That's normal, and both are
for the same payment.

### …the customer pays twice by mistake?
Each press of Pay creates a separate order, so you'll see two "New order"
emails. Keep one and **refund the other** (see below).

### …something sells out while they're paying?
The website checks stock before payment. If two people buy the last item
at the same moment, the order is still marked paid, but office@'s email
starts with **"OVERSOLD"** and says which item. Either restock it, or
refund that part and let the customer know.

### …a customer wants a refund?
Refunds are done in the **Paystack dashboard**, by someone at Book Buzz
Foundation with access: open the payment → **Refund**. Then reply to the
customer to confirm. *(A proper "refunded" email and an order screen for
staff are coming in a later update.)*

### …the customer typed the wrong address or phone number?
They can reply to their receipt, or you can reply to the "New order" email
to check with them. Fix it before sending the parcel.

### …the customer lives outside Lagos?
They choose their **state** in the address. The website sets the delivery
price from it: ₦2,500 in Lagos State, ₦4,500 anywhere else in Nigeria.
There's also a **landmark** box (e.g. "opposite the filling station"),
because couriers rely on it.

### …someone abroad wants to buy?
Outside Nigeria, the website opens **Shop Aké London** (prices in £), which
delivers to **UK addresses only** or offers collection at Aké London. To
send to a Nigerian address, they switch to **Shop Aké Lagos** with one
click and pay in naira. Paystack accepts cards from abroad.

### …the customer wants to collect instead of delivery?
At checkout they can choose **"Collect at Aké Lagos"** (free). The
"New order" email shows "Collect at Aké Lagos" instead of an address.

### …the customer spends a lot?
Delivery is free on orders of **₦30,000 or more**. The website works this
out by itself.

### …the customer has a question about their order?
They reply to any of our emails, or write to office@akefestival.org with
their order number.

### …we want to change prices or products?
For now, ask the developer. Staff will be able to do it themselves in a
later update.

### …Book Buzz Foundation's other Paystack payments come in?
They don't affect the shop. The website only pays attention to its own
orders (the ones starting **AKE-**) and ignores everything else on the
account.

---

## Who does what

| Task | Who |
|---|---|
| Pack and send orders from the "New order" emails | Aké team (office@) |
| Answer customer questions | Aké team (office@) |
| Refunds in the Paystack dashboard | Book Buzz Foundation, whoever has Paystack access |
| Paystack account and settings | Book Buzz Foundation (Kehinde) |
| Fixes, price changes, new products (for now) | Kelechi (developer) |

---

## Coming later

- Emails telling customers **"Your order is on its way"**, **"Ready to
  collect"** and **"Refunded"**.
- A simple **staff screen** to see all orders and update them.
- Real prices, photos and stock, then the switch from test mode to **real
  payments**.
- A decision on how **London** customers pay.
