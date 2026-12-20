# The Aké shop: how payments work today, and your decisions

*For the Aké site owner. It explains how the shop handles payments right
now, then asks what you'd like to keep or change. Each question has a
suggested answer, so a quick "yes" is fine.*

Status: built and in **test mode** (pretend payments, nothing real is
charged). Real payments start only once you've signed off.

---

## Part 1: How it works today

### Shop Aké Lagos (prices in ₦)

**Paying.** The customer fills their cart and presses Pay. They go to
**Paystack's** secure page and pay by card, bank transfer or USSD. Our
website never sees card details. The money goes to **Book Buzz
Foundation's Paystack account**.

**What happens in each case:**

| Situation | What the customer sees | What Aké gets | The order |
|---|---|---|---|
| **Paid** | "Thank you, your order is paid" + an email receipt | An email with everything needed to pack it | Paid |
| **Declined or not enough money in the account** | "Your payment didn't go through, no money was taken" + an email with a *Try again* button | Nothing | Failed, cart kept |
| **Started paying but closed the page** | Nothing at first, then **one** reminder email after 2 hours | Nothing | Waits |
| **Still unpaid after 24 hours** | An "order cancelled" email with a button to refill the cart | Nothing | Cancelled |
| **Paid, but their phone died before the thank-you page** | Still gets the receipt (Paystack tells our website directly) | The order email as usual | Paid |
| **Bank transfer that takes a while** | Gets the receipt the moment Paystack confirms it | The order email then | Paid when confirmed |
| **Paid twice by mistake** | Two receipts (two separate orders) | Two order emails | Refund one |
| **Last item sold to two people at once** | Both are marked paid | The second email starts with **"OVERSOLD"** | Restock or refund that item |
| **Amount doesn't match** (very rare, e.g. tampering) | Not confirmed | Not sent | Not marked paid; flagged for checking |
| **Refund** | Done by someone at Book Buzz Foundation in the **Paystack dashboard** | — | *(A "refunded" email and staff screen come later)* |

Customers may also get Paystack's own receipt alongside ours. That's
normal, and our email tells them so.

### Shop Aké London (prices in £)

- Shown automatically to visitors outside Nigeria. Anyone can switch shops.
- The checkout form is complete and checks every field, but **online
  payment is switched off**. Paystack can't charge in pounds, so pressing
  Pay checks the details, then says payment isn't switched on yet and to
  email office@ for now.
- Delivery is **UK addresses only**, or collection at Aké London. Someone
  sending to Nigeria is offered a one-click switch to Shop Aké Lagos.

---

## Part 2: What the checkout form asks

**Both shops:** full name, email, phone (for the courier; saved in
international form, e.g. 0803… becomes +234803…), then **Deliver** or
**Collect**.

| | Shop Aké Lagos | Shop Aké London |
|---|---|---|
| Address fields | Street address · Landmark or directions *(optional)* · Town or city · State (list of all 36 states + FCT) | Address line 1 · Line 2 *(optional)* · Town or city · Postcode (must be a UK postcode) |
| Delivery price | **₦2,500** in Lagos State, **₦4,500** elsewhere in Nigeria, worked out from the state chosen | **£5** anywhere in the UK |
| Free delivery from | ₦30,000 | £60 |
| Collect | Free, "at the festival bookshop" | Free, 3 July 2027, Gateway House |
| Country | Nigeria (fixed) | United Kingdom (fixed) |

Phones and browsers fill saved addresses in one tap. The state and town
start with a rough guess from the visitor's internet connection, which they
can change. There's no "allow location" pop-up.

*All prices and delivery rates above are placeholders until you confirm
them.*

---

## Part 3: Questions for you

**Delivery and collection**
1. **Delivery prices.** Keep ₦2,500 (Lagos State), ₦4,500 (rest of
   Nigeria) and £5 (UK)? Or should some states cost more, such as the far
   north? *Suggested: keep the two Nigerian rates for now.*
2. **Free delivery.** From ₦30,000 and £60? Or never free? *Suggested: keep.*
3. **Who delivers?** Which courier, and are "2 to 4 working days" (Lagos)
   and "3 to 7" (elsewhere) right?
4. **Collecting in Lagos.** Where exactly ("the festival bookshop", Ouida
   Books?), and can people collect **outside** festival dates?
5. **Collecting in London.** Only on 3 July 2027 at the festival, or
   somewhere else before then too?
6. **Outside Nigeria and the UK.** No international shipping for now (UK
   address or collect in London only). Is that right? *Suggested: yes.*

**Refunds, returns and problems**
7. **Who does refunds** in the Paystack dashboard? Kehinde, or someone else?
8. **Returns and exchanges.** Can people return items or swap a T-shirt
   size? Within how many days, and who pays for the return delivery?
   *(This goes into a short "Delivery & returns" page.)*
9. **Cancelling after paying.** If a customer changes their mind before
   the order is sent, is it a full refund?
10. **Sold out.** If two people buy the last item at once: refund the
    second person, or let them wait for a restock? *Suggested: refund
    unless restock is within a week.*

**Money**
11. **Paystack's fee** (a small percentage on each payment). Should Aké
    absorb it (the customer pays the shown price), or add it at checkout?
    *Suggested: Aké absorbs it, so customers see one clear price.*
12. **VAT.** Do the prices include VAT, or does none apply?
13. **Bank statements.** Customers' statements will show **Book Buzz
    Foundation** (the Paystack account's name), not "Aké". Is that fine?
14. **London payments.** How should London customers pay?
    - **(a)** Stripe in pounds. Aké opens a UK Stripe account. *Suggested.*
    - **(b)** Paystack in naira. Their bank converts, which can look
      confusing next to £ prices.
    - **(c)** Keep it off and take London orders by email for now.

**Emails and the form**
15. **The not-paid emails.** One reminder after 2 hours and cancelling
    after 24 hours. Keep both, change the timing, or turn them off?
    *Suggested: keep.*
16. **Who gets "New order" emails?** Just office@akefestival.org, or
    someone else who packs orders too?
17. **Anything to add to the form?** For example:
    - a gift message
    - a second phone number
    - "deliver to someone else" (a different name)
    - a tick box to join the newsletter

    *Suggested: the newsletter tick box (unticked by default).*
18. **Anything to remove?** For example, is the landmark box useful to your
    courier?

**Launch**
19. **Real prices, photos and stock numbers.** Who sends them, and by when?
20. **Going live.** Who signs off before real payments are switched on?

---

*Reply with the question numbers and your answers, e.g. "1: keep, 7:
Kehinde, 14: a". Anything you don't answer stays as it is now.*
