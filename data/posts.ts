export interface BlogPost {
  slug: string;
  title: string;
  /** One or two sentences, used for the meta description and the post list. */
  description: string;
  /** ISO date the post was first published (on LinkedIn or here). */
  date: string;
  tags: string[];
  /**
   * Plain text. Blank lines separate blocks. A block whose lines all start with "1. ", "2. "…
   * is a numbered list, one whose lines all start with "- " or "→ " is a bullet list,
   * a block starting with "## " is a subheading, anything else is a paragraph.
   */
  body: string;
  /** Where the post first appeared, if it was republished from LinkedIn. */
  originalUrl?: string;
}

export const POSTS: BlogPost[] = [
  {
    slug: "building-trust-into-a-marketplace-with-escrow",
    title: "Building trust into a marketplace: why Mini Mart started with escrow",
    description:
      "The biggest problem with buying from small online sellers isn't price, it's trust. How Mini Mart holds every payment in escrow until delivery.",
    date: "2026-11-19",
    tags: ["Mini Mart", "escrow", "marketplace", "Laravel", "React Native", "fintech"],
    body: `The biggest problem with buying from small online sellers in Nigeria isn't price. It's trust.

"What if I pay and nothing comes?"

So when I built Mini Mart, I started with the money, not the storefront.

Every paid order on Mini Mart is held in escrow. The seller only gets paid after the buyer's order is delivered. Buyers stop gambling, and honest sellers stop losing sales to people who are scared to pay first.

## What's live today

- Multi-vendor: each seller runs their own store, from kitchenware to native fashion
- Search and browse by store, category and price
- A React web app, plus native apps on Google Play and the App Store built with React Native
- A Laravel backend handling orders, payments and escrow release

## The hard part

The hardest part wasn't the UI. It was the order and payment states: paid, held, delivered, released, disputed. Every transition has to be correct, because it's real money.

You can try it at minimart.vetristech.com.

If you're building marketplaces or payment flows, I'd like to hear how you handle escrow and disputes.`,
  },
  {
    slug: "design-for-the-failed-transfer-first",
    title: "Design for the failed transfer first: what slows digital payments in Northern Nigeria",
    description:
      "Traders have moved from cash to transfers and POS, but one thing still slows adoption: trust when a transfer fails. What fintechs should build for.",
    date: "2026-11-23",
    tags: ["fintech", "payments", "Northern Nigeria", "digital payments", "product design"],
    body: `Two years ago, many traders around me in Gombe only took cash.

Today, most of them take transfers and POS every day.

But one thing still slows adoption in the North more than anything else: trust when a transfer "fails".

The customer says "I've sent it." The trader says "I haven't received it." Then the money takes days to come back, and both of them go back to cash next time.

That's not a technology problem. It's a confidence problem.

## What the winning fintechs will do

The fintechs that win here won't just have the best app. They'll be the ones that:

→ show clearly where the money is, right now
→ resolve failed transfers in hours, not days
→ have real people customers can talk to, which is why Moniepoint opening physical offices matters

If you're building for Northern Nigeria, design for the failed transfer first. That's the moment you win or lose trust.`,
  },
  {
    slug: "when-should-a-seller-get-paid-escrow-rules",
    title: "When should a seller get paid? Mini Mart's escrow release rules",
    description:
      "Delivery codes, a 48-hour inspection window, disputes and refunds: the rules that decide when Mini Mart releases a buyer's money to the seller.",
    date: "2026-11-24",
    tags: ["Mini Mart", "escrow", "marketplace", "product design", "e-commerce"],
    body: `When should a seller get paid?

On Mini Mart, buyers pay into escrow, not straight to the seller. Here are the rules today:

1. The buyer pays and the money is held.
2. At handover, the buyer gives the seller a 4-digit delivery code. The seller enters it and gets paid.
3. If the buyer never confirms, the money is released automatically after a 48-hour inspection window, unless they open a dispute.
4. If the seller goes quiet for 48 hours, the buyer can cancel and get a full refund to their wallet.

## The 48-hour question

48 hours is the number I keep going back and forth on.

Sellers want their money faster. Buyers want time to check what they received.

Is 48 hours fair to both sides, or is it too short or too long? It's the trade-off every escrow marketplace has to settle.`,
  },
  {
    slug: "a-payment-webhook-is-not-proof",
    title: "A payment webhook is not proof: 6 checks before any money moves",
    description:
      "Signature, amount, API confirmation, replays, reversals and data minimisation: the six checks Mini Mart runs on every Paystack payout webhook.",
    date: "2026-11-26",
    tags: ["webhooks", "Paystack", "Laravel", "payment security", "fintech"],
    body: `A payment webhook is a message that says "this happened". It isn't proof.

When Paystack tells Mini Mart a seller payout succeeded or failed, here's what happens before any money moves:

1. Check the signature. If it's wrong, nothing changes.
2. Check the amount. If Paystack reports a different amount than we recorded, nothing changes.
3. Ask Paystack's API directly. If a correctly signed event says "success" but the API says the transfer failed, the API wins.
4. Survive replays. If the same "failed" event arrives twice, the seller's money is returned once, not twice.
5. Handle reversals. If a transfer is marked paid and later reversed, the money goes back to the seller's balance.
6. Store less. Seller BVNs are verified, never stored in full.

Each of these is an automated test, because "it worked when I tried it" isn't good enough for money.`,
  },
  {
    slug: "what-happens-when-you-type-a-web-address",
    title: "What happens when you type a web address? The one-second journey",
    description:
      "DNS, requests, servers, packets and the lock icon: what really happens in the second between pressing Enter and seeing a web page, explained with a letter.",
    date: "2026-12-13",
    tags: ["Programming 101", "web basics", "DNS", "HTTP", "HTTPS", "beginners"],
    body: `You type a web address, press Enter, and a page appears before you finish blinking. In that moment, your request may have crossed an ocean and come back. Here's the journey, step by step.

## Think of sending a letter

To send a letter you need four things: the person's name, their address, the letter itself, and someone to deliver it. Opening a website works exactly the same way.

## Step 1: Find the address (DNS)

Computers don't understand names like google.com. They find each other using numbers called IP addresses, something like 172.217.16.238.

So before anything else, your device asks a DNS server: "What's the number for google.com?" DNS is the internet's contacts list. You know the name, it gives you the number.

## Step 2: Send the request

Now your browser writes a short message called an HTTP request: "Please send me your home page."

It leaves through your Wi-Fi router, passes through your internet provider, and travels along cables, some of them lying on the ocean floor.

## Step 3: The server answers

A server is just a computer that's always on, waiting for requests. It reads yours, builds the page, and sends it back in small pieces called packets. Each packet can take a different road. Your device puts them back in order when they arrive.

## Step 4: Your browser builds the page

The browser reads three things:

- HTML: the structure (headings, text, buttons).
- CSS: the look (colours, fonts, layout).
- JavaScript: the actions (what happens when you click).

It puts them together, and the page appears. All of this usually takes less than a second.

## That little lock icon

The padlock means HTTPS: your letter was sealed before it left. Anyone in the middle sees an envelope, not your password or card number. If a site asks for your details and shows no lock, close it.

## Why this matters if you're learning to code

Almost every web problem lives in one of these steps: a domain pointing to the wrong address, a server that's down, a slow request, or a page that breaks in the browser. Once you know the journey, you know where to look.

## The one sentence to remember

Name, address, request, response, page: the web is a letter delivered in under a second.

## Try it yourself (no code needed)

Open https://dns.google/resolve?name=google.com and you'll be asking Google's DNS the same question your browser asks every time. Look for "data": that number is google.com's real address right now. Change google.com at the end of the link to your favourite website and try again.

Want more lessons like this? Follow Programming 101 on WhatsApp: https://whatsapp.com/channel/0029VbE4Vm79mrGj34FBUl1W`,
    originalUrl:
      "https://www.linkedin.com/pulse/what-happens-when-you-type-web-address-one-second-journey-ahmad-isah-spy9e/",
  },
  {
    slug: "python-or-javascript-let-your-goal-choose",
    title: "Python or JavaScript? Let your goal choose",
    description:
      "Python or JavaScript first? What each language is really good at, why your goal should pick your language, and the mistake that keeps beginners stuck.",
    date: "2026-12-14",
    tags: ["Programming 101", "Python", "JavaScript", "learn to code", "beginners"],
    body: `"Should I learn Python or JavaScript first?" It's the question I get most from beginners, and it stops a lot of people before they write a single line of code. Here's a straight answer.

## First, the good news

Both are excellent. Both are among the most used languages in the world. Both can get you a job. You really can't make a bad choice here. The only bad choice is not choosing.

## Python: reads almost like English

Python was designed to be easy to read. A simple program looks like this:

print("Hello, world")

Where Python shines:

- Data: analysing numbers, spreadsheets and reports.
- Automation: scripts that do boring tasks for you, like renaming 500 files.
- AI and machine learning: most AI tools and research are built with Python.

If you love numbers, data or AI, start with Python.

## JavaScript: the language of the web

JavaScript runs inside every web browser on the planet. The same "hello" looks like this:

console.log("Hello, world")

Where JavaScript shines:

- Websites: anything that moves, pops up or updates on a page.
- Web apps: dashboards, shops, chat apps.
- Mobile apps: with tools like React Native, one language can build phone apps too.

If you want to see your work on a screen quickly, start with JavaScript.

## Don't ask "which is best?"

Ask "what do I want to build?"

- Websites and apps: JavaScript.
- Data, automation and AI: Python.

Your goal picks your language, not the other way round.

## The secret nobody tells beginners

Your second language is much easier than your first. Variables, if statements, loops and functions work almost the same in both. Once you know one well, picking up the other takes weeks, not months. Most working developers use both.

## The real mistake

Switching every two weeks. Python this week, JavaScript next week, a new course the week after, and nothing finished. Pick one language and build three small projects with it: a calculator, a to-do list, and something you would actually use.

## The one sentence to remember

Pick the language that matches what you want to build, then stick with it long enough to finish something.

## Try it yourself (no install needed)

- Python: open https://www.programiz.com/python-programming/online-compiler/ then type print("Hello, world") and press Run.
- JavaScript: on a laptop, press F12 (or right-click and choose Inspect), open the Console tab, type console.log("Hello, world") and press Enter.

You just ran code in both languages. Which one felt more natural?

Want more lessons like this? Follow Programming 101 on WhatsApp: https://whatsapp.com/channel/0029VbE4Vm79mrGj34FBUl1W`,
    originalUrl:
      "https://www.linkedin.com/pulse/python-javascript-let-your-goal-choose-ahmad-isah-lcbwe/",
  },
];

/** Newest first. */
export function getPosts(): BlogPost[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
