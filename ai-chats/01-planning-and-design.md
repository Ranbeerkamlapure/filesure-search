# Codex conversation 1 of 2 — Assignment, dataset and interface design

> Direct text export of the recorded conversation through 2026-12-31 10:17:04 UTC. Includes user messages, progress updates and replies. Local links and attachments are shown by filename or repository path. Images, tool logs and system metadata are excluded.

---

## 1 · User · 2026-12-31 07:50:07 UTC

*Attachments* `FileSure-AI-Builder-Internship.pdf`



---

## 2 · Codex progress · 2026-12-31 07:50:11 UTC

I’ll use the PDF skill to check what the attachment covers. Your request came through blank, so I’ll treat the document’s instructions as context until you tell me what you’d like help with.

---

## 3 · Codex · 2026-12-31 07:50:45 UTC

I’ve reviewed the FileSure AI Builder Internship brochure. `FileSure-AI-Builder-Internship.pdf`

What would you like me to help you with?

1. **Suggest a standout AI project** for this internship.
2. **Build a complete working project** from scratch.
3. **Prepare your internship application** and resume.
4. **Prepare for the technical interview** and live coding round.
5. **Explain the internship** and its requirements.

I recommend starting with **Option 1**, then building the selected project together.

---

## 4 · User · 2026-12-31 07:54:07 UTC

*Attachments* `codex-clipboard-fdacf21f-70ce-4c1e-9cf8-cecc79ca91de.png`, `codex-clipboard-066fab9b-0db7-4249-97c2-bc3af12703f4.png`, `codex-clipboard-3a23ece1-0469-420f-b0ba-1c99ef3f9da7.png`, `codex-clipboard-fceae854-e458-461f-85dd-803cf71f8ea6.png`

So they have assigned me a project. I didn't read it yet. So explain me what they are expecting from me and what is the project about?

---

## 5 · Codex · 2026-12-31 07:55:23 UTC

Congratulations, Ranbeer! You've cleared the initial application screening for the **FileSure AI Builder Internship** and received their take-home technical assignment.

I've read all four screenshots carefully. Let me explain everything in simple terms, including what they're actually testing and how you can maximise your chances of getting selected.

# 1. What is your project?

| Detail | Description |
|---|---|
| **Project name** | Company Search |
| **Project type** | Web application |
| **Dataset** | 600 fictional companies provided by FileSure |
| **Expected development time** | Approximately 3 hours |
| **Deadline** | Sunday, 3 January, 11:59 PM IST |
| **AI tools** | Allowed and explicitly encouraged |
| **Deployment** | Mandatory |
| **Difficulty** | Beginner to intermediate, in my assessment |

Essentially, **you have to build a smart search engine for Indian companies.**

Think of Google Search, but specifically for companies in their provided dataset.

---

# 2. What problem are you solving?

Imagine a customer wants to find a company whose registered name is:

**Shree Krishna Technologies Private Limited**

However, the customer might search using any of these variations.

| What the user types | What should happen |
|---|---|
| `Shree Krishna Technologies` | Find the company |
| `Shree Krshna Technologies` | Find it despite the spelling mistake |
| `Krishna Tech` | Find relevant matches |
| `SHREE KRISHNA` | Ignore capitalisation |
| `Shree Krishna Tech Pvt Ltd` | Understand common abbreviations |
| Company's previous name | Find the current company |
| Company's registration number | Find the corresponding company |
| `xyzabcdef123` | Show a helpful no-results message |

These are illustrative examples. We haven't examined their actual CSV dataset yet.

The challenge is that people rarely remember the exact registered name of a company.

Your application needs to help them find the correct company anyway.

# 3. What features are mandatory?

They have explicitly mentioned four main requirements.

## A. Intelligent company search

Users should be able to search using:

- Current company name
- Previous company name
- Company registration number
- Misspelled names

This involves a concept called **Fuzzy Search**, which allows a search engine to find approximate matches.

For example, searching for `Microsft` should still find `Microsoft`.

## B. Differentiate similar companies

Suppose there are three companies with almost identical names.

| Company | State | Status |
|---|---|---|
| Krishna Technologies Pvt Ltd | Karnataka | Active |
| Krishna Technology Pvt Ltd | Maharashtra | Active |
| Krishna Technologies Limited | Gujarat | Inactive |

Your interface should provide enough information for the user to identify the correct company.

Depending on the CSV columns, you could display:

- Company name
- Company registration number
- Previous name
- State
- Company status
- Date of incorporation, if available

## C. Filters

Users must be able to narrow down search results using:

- **State** — Karnataka, Maharashtra, Gujarat, etc.
- **Status** — Active, inactive and other available statuses.

Both filters should work together with the search bar.

## D. Handle incorrect and empty searches

If someone searches for a company that doesn't exist, the application should provide useful guidance.

For example:

> **No companies found for “Krishnaxyyy”**
>
> Try checking your spelling, searching with fewer words or removing your filters.
>
> [Clear filters] [Reset search]

They will also test what happens when someone enters empty, incorrect or extremely long input.

---

# 4. What could your website look like?

A simple conceptual layout could look like this. The company details below are illustrative.

```text
┌────────────────────────────────────────────────────────────┐
│  FILESURE                         Company Search          │
├────────────────────────────────────────────────────────────┤
│                                                            │
│              Find the right company                        │
│     Search by company name, previous name or CIN           │
│                                                            │
│    ┌──────────────────────────────────────────────────┐    │
│    │ 🔍  Krishna Technologies                      × │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│    [ All States ▼ ]  [ All Statuses ▼ ]  Clear filters    │
│                                                            │
│    3 companies found                                       │
│                                                            │
│    ┌──────────────────────────────────────────────────┐    │
│    │ Krishna Technologies Private Limited     ACTIVE │    │
│    │ Karnataka · Bengaluru                           │    │
│    │ CIN: U72200KA2020PTC123456                      │    │
│    │ Formerly: Krishna Software Solutions            │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│    ┌──────────────────────────────────────────────────┐    │
│    │ Krishna Technology Private Limited       ACTIVE │    │
│    │ Maharashtra · Mumbai                            │    │
│    │ CIN: U72200MH2018PTC654321                      │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
│    ┌──────────────────────────────────────────────────┐    │
│    │ Krishna Technologies Limited           INACTIVE │    │
│    │ Gujarat · Ahmedabad                             │    │
│    │ CIN: U72200GJ2015PLC123789                      │    │
│    └──────────────────────────────────────────────────┘    │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

They want something professional enough to be used by:

- Chartered accountants
- Lawyers
- Business owners
- Financial professionals

It should work equally well on mobile phones and laptops.

---

# 5. How will they evaluate you?

**This is the most important part of the assignment.**

They have disclosed their exact marking scheme.

| Evaluation criteria | Marks | Weightage |
|---|---:|---|
| **AI steering** | **35** | 🟪🟪🟪🟪🟪🟪🟪 |
| System architecture | 20 | 🟪🟪🟪🟪 |
| Functionality | 20 | 🟪🟪🟪🟪 |
| Presentation | 15 | 🟪🟪🟪 |
| Design | 10 | 🟪🟪 |
| **Total** | **100** | |

They also mention that they use automated checks and AI to assess and rank submissions for interview slots.

## AI steering — 35 marks

This is where you can make the biggest difference.

They want to see:

- How you communicate with AI.
- How clearly you define problems.
- How you provide context.
- How you evaluate AI-generated solutions.
- How you identify mistakes.
- How you correct those mistakes.
- How you make independent technical decisions.

For example, compare these two approaches.

**Weak prompt:**

> Build the entire company search website for me. Make it professional.

**Strong prompt:**

> Analyse the provided CSV dataset before writing any code. Identify similar company names, previous names, inconsistent formatting and potential search edge cases. Recommend a search and ranking strategy that prioritises exact matches while supporting spelling mistakes. Explain the trade-offs.

Then, after testing, a useful follow-up might be:

> I noticed that searching for a misspelled company name returns several unrelated companies above the intended result. Investigate why this happens and propose a ranking improvement. Add a test that reproduces the problem before changing the implementation.

That is the kind of interaction they want to see.

**They are evaluating your ability to work with AI as an engineer.**

## System architecture — 20 marks

They want to see whether your application is organised logically.

For example:

```text
              Company CSV Dataset
                       │
                       ▼
             Data Parsing & Cleaning
                       │
                       ▼
                Search Engine
                       │
              ┌────────┴────────┐
              ▼                 ▼
        Match Ranking       Filters
              │                 │
              └────────┬────────┘
                       ▼
                Search Results
                       │
                       ▼
                User Interface
```

You should understand how each component works and why you chose that approach.

## Functionality — 20 marks

They will actually test your website using:

- Spelling mistakes
- Previous company names
- Company numbers
- Nearly identical company names
- Different filters
- Invalid searches
- Empty inputs
- Very long queries

## Presentation — 15 marks

They want to know whether you understand your own project and can explain it confidently.

## Design — 10 marks

They will evaluate:

- Visual appearance
- Typography
- Colour combinations
- Spacing
- Mobile responsiveness
- Ease of use
- Professionalism

---

# 6. Do you need to build an AI or machine learning model?

**No. The assignment does not require an AI model.**

You are expected to use AI tools during development. The search functionality itself can be implemented using conventional search algorithms.

You don't necessarily need:

- An OpenAI API key
- A chatbot
- A trained machine learning model
- A vector database
- A backend server
- Authentication
- A paid cloud service

Since there are only 600 companies, the entire search could run efficiently inside the browser.

### My recommended technology stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Reliable and maintainable code |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| Fuse.js | Fuzzy search |
| Papa Parse | Reading the CSV dataset |
| Lucide React | Professional icons |
| Vitest | Automated testing |
| Vercel | Deployment |
| GitHub | Source code management |
| ChatGPT / Codex | AI-assisted development |

This is my initial recommendation. We should finalise the search strategy after examining the dataset.

---

# 7. What exactly do you have to submit?

There are **four mandatory deliverables**.

## ① Live website link

Your application must be deployed online.

Anyone should be able to open it without logging in.

You can use GitHub Pages, Vercel or Netlify.

## ② Public GitHub repository

Your entire source code must be uploaded to a public GitHub repository.

A well-organised repository could look like this:

```text
filesure-company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   ├── services/
│   ├── utils/
│   ├── types/
│   ├── tests/
│   └── App.tsx
│
├── ai-chats/
│   ├── 01-planning.md
│   ├── 02-development.md
│   └── 03-testing.md
│
├── README.md
├── package.json
└── index.html
```

## ③ Complete AI chat history

**This is extremely important.**

They require every AI conversation used for this project, unedited.

Their instructions specify:

- Share links to ChatGPT or Claude conversations.
- Export the original conversations as Markdown files (`.md`).
- Store them in a folder named `ai-chats` in your repository.
- Include your own messages in full.
- Export editor-based AI conversations as well.
- Don't submit screenshots or PDFs as substitutes.
- Don't ask AI to recreate or rewrite the conversations.

Since we are already discussing your assignment, you should preserve this conversation too. Keep passwords, API keys and private information out of project chats because the repository will be public.

## ④ Project demonstration video

| Requirement | Details |
|---|---|
| Recommended duration | 5 minutes |
| Maximum duration | 10 minutes |
| Camera | Turned on |
| Screen sharing | Required |
| Language | Simple English is acceptable |
| Reading a script | Explicitly prohibited |
| Short handwritten points | Allowed |

In your video, you need to explain six things:

1. What you built.
2. How the different parts work together.
3. What technical decisions you made and why.
4. How you guided AI.
5. A real mistake AI made during development.
6. How you identified and fixed that mistake.

They want a natural explanation, similar to a live interview.

**They explicitly state that without the AI chats and video, your project will not be reviewed.**

They also state that reading from a script will prevent your application from moving forward.

---

# 8. What happens if you get shortlisted?

You will have a **30-minute live technical interview**.

During the interview:

- You share your screen.
- They ask you to modify your own project.
- You can use AI tools.
- You explain your thinking while making the changes.

For example, they might ask you to:

- Add a new filter.
- Change the search ranking.
- Add sorting functionality.
- Fix a search bug.
- Improve the mobile layout.
- Change how previous company names appear.

These are possible interview examples, not confirmed questions.

This is why understanding the project is essential.

---

# 9. How can we make your project stand out?

Once the mandatory requirements are working correctly, I would consider the following improvements.

| Feature | Benefit |
|---|---|
| Intelligent search ranking | Places the most relevant company first |
| Highlight matched text | Shows why a company appeared |
| Previous-name match indicator | Explains unexpected search results |
| Did you mean? suggestions | Helps users recover from spelling mistakes |
| Copy company number button | Useful for business professionals |
| Instant search results | Makes searching faster |
| Keyboard navigation | Improves accessibility |
| Active filter indicators | Makes filtering understandable |
| Mobile-friendly result cards | Improves usability on smaller screens |
| Automated search tests | Demonstrates engineering judgement |
| Helpful empty states | Makes the application easier to use |

However, we should prioritise search accuracy and reliability before adding extra features.

# 10. How I suggest we approach this project

Although FileSure estimates three hours, we can divide the development into focused stages.

| Phase | Work | Estimated time |
|---|---|---:|
| 1 | Analyse CSV and identify challenges | 15 min |
| 2 | Decide architecture and search algorithm | 15 min |
| 3 | Design the interface | 25 min |
| 4 | Implement search and ranking | 40 min |
| 5 | Implement filters and result components | 25 min |
| 6 | Test edge cases and correct mistakes | 30 min |
| 7 | Improve mobile responsiveness and polish | 15 min |
| 8 | Documentation and deployment | 15 min |
| | **Total development time** | **3 hours** |

We should reserve additional time for exporting conversations, recording your video and checking the submission.

---

# 11. What I think FileSure is really looking for

After reading the internship brochure and the assignment, my interpretation is that they want someone who can:

- Understand a real business problem.
- Break it into smaller technical problems.
- Use AI effectively.
- Question AI-generated answers.
- Build a reliable product.
- Think from the customer's perspective.
- Explain technical decisions independently.
- Take ownership of their work.

The fact that **AI steering carries 35 marks while visual design carries only 10** tells us a lot about their priorities.

We should work through this project collaboratively, with you understanding the decisions, testing the results and challenging my suggestions whenever something doesn't make sense. That will also prepare you for the live interview.

---

# 12. What should we do next?

Go to your [FileSure project page](https://careers.filesure.in/project) and click the button shown in your second screenshot:

**Download the company list (CSV)**

Upload that CSV file here.

Before writing any code, I recommend we analyse all 600 companies to understand:

- What information is available.
- How many similar company names exist.
- How previous names are represented.
- What spelling and formatting challenges exist.
- What search algorithm would work best.
- What edge cases we should test.
- How we should design the interface around the actual data.

**Our goal should be to build a small, polished, accurate company search application that you can confidently explain and modify yourself during the interview.**

---

## 6 · User · 2026-12-31 10:05:58 UTC

*Attachments* `companies.csv`

Here is the CSV file. Analyse all 600 companies and explain to me what challenges we might face and how we should approach this project before we start coding.

---

## 7 · Codex progress · 2026-12-31 10:06:04 UTC

I’ll use the spreadsheet skill to inspect all 600 records, then turn the findings into a search plan and test cases using real examples from the CSV. I’ll leave the project code untouched.

---

## 8 · Codex progress · 2026-12-31 10:06:46 UTC

I found 308 records that share an exact current name with another company. Eight pairs even share the same state and status. I’ll check how often former names overlap with current ones and test what a basic search would miss.

---

## 9 · Codex · 2026-12-31 10:09:14 UTC

I've analysed **all 600 companies across all seven columns** of your CSV file, including duplicate names, historical names, registration numbers, spelling variations, company statuses and potential search conflicts.

There are some interesting challenges hidden in this dataset. FileSure appears to have deliberately created situations where a basic search engine would fail.

**The biggest challenge is identifying the correct company when multiple companies have almost identical or even completely identical names.**

Source analysed — `companies.csv`

# 1. Understanding the dataset

The dataset is relatively small, approximately 61 KB, and contains seven columns.

| Column | Meaning | Example |
|---|---|---|
| `company_number` | Unique company identification number | U63241UP2023PTC100000 |
| `name` | Current registered company name | Chandika Textiles Private Limited |
| `old_name` | Previous company name | Everline Foods Pvt Ltd |
| `state` | Registered state | Karnataka |
| `incorporated` | Date of incorporation | 2018-11-04 |
| `status` | Current company status | Active |
| `paid_up_capital_inr` | Paid-up capital in rupees | ₹4,53,00,000 |

## Overall dataset statistics

| Metric | Actual finding |
|---|---:|
| Total companies | 600 |
| Unique company numbers | 600 |
| Unique current company names | 424 |
| Companies sharing an identical current name | **308** |
| Companies with previous names | 90 |
| Companies without previous names | 510 |
| Unique previous names | 86 |
| States represented | 10 |
| Company statuses | 4 |
| Earliest incorporation date | 5 January 1985 |
| Latest incorporation date | 17 December 2024 |
| Lowest paid-up capital | ₹2 lakh |
| Highest paid-up capital | ₹4.99 crore |
| Missing mandatory field values | 0 |
| Longest current company name | 45 characters |

The data is structurally clean. Its difficulty comes from ambiguity between companies.

## Company status distribution

| Status | Companies | Percentage |
|---|---:|---:|
| 🟢 Active | 339 | 56.5% |
| 🔵 Amalgamated | 91 | 15.2% |
| 🔴 Strike Off | 85 | 14.2% |
| 🟠 Under Liquidation | 85 | 14.2% |

All four statuses must be available as filters.

## State-wise distribution

| State | Companies | Distribution |
|---|---:|---|
| Uttar Pradesh | 70 | ██████████████ |
| Delhi | 70 | ██████████████ |
| Gujarat | 67 | █████████████ |
| Rajasthan | 65 | █████████████ |
| Karnataka | 62 | ████████████ |
| Maharashtra | 60 | ████████████ |
| West Bengal | 57 | ███████████ |
| Tamil Nadu | 52 | ██████████ |
| Kerala | 52 | ██████████ |
| Telangana | 45 | █████████ |

Interestingly, all 40 possible combinations of state and status exist in the dataset.

---

# 2. The hidden challenges in the dataset

These are the areas where I believe FileSure will particularly test our application, based on their assessment criteria and the data they provided.

## Challenge 1 — Completely identical company names

**Difficulty — High**

Out of 600 companies, only 424 current company names are unique.

| Number of companies sharing a name | Distinct names | Companies involved |
|---|---:|---:|
| 1 | 292 | 292 |
| 2 | 100 | 200 |
| 3 | 24 | 72 |
| 4 | 4 | 16 |
| 5 | 4 | 20 |
| **Total** | **424** | **600** |

That means **51.3% of all companies share their exact registered name with at least one other company.**

### Real example from the CSV

Search for `Chandika Textiles Private Limited`.

| Company | State | Status | Incorporated |
|---|---|---|---:|
| Chandika Textiles Private Limited | Uttar Pradesh | Strike Off | 2023 |
| Chandika Textiles Private Limited | West Bengal | Active | 1998 |
| Chandika Textiles Private Limited | Karnataka | Active | 2018 |

All three are separate companies with different registration numbers.

### How we should solve it

- Always use `company_number` as the unique identifier.
- Never remove duplicate records based on company name.
- Display state, status, incorporation date and company number prominently.
- Allow customers to narrow down results using filters.

A search engine that returns just one of these companies would be incorrect.

---

## Challenge 2 — Identical name, state and status

**Difficulty — Very high**

This is one of the most interesting discoveries in the dataset.

I found **eight pairs of companies with identical names, identical states and identical statuses.**

Consider these two actual records.

| Detail | Company A | Company B |
|---|---|---|
| Name | Manthan Logistics Private Limited | Manthan Logistics Private Limited |
| State | Telangana | Telangana |
| Status | Active | Active |
| Incorporated | 23 Oct 1997 | 5 Dec 2000 |
| Paid-up capital | ₹4.29 crore | ₹3.28 crore |
| Previous name | Harbourly Electricals Private Limited | Harbourly Trading Pvt Ltd |
| Company number | U16488TG1997PTC100685 | U98736TG2000PTC157129 |

Even after applying both filters, these two companies remain.

### How we should solve it

Every result should include sufficient identifying information.

A professional result card could look like this:

```text
┌──────────────────────────────────────────────────────┐
│ Manthan Logistics Private Limited          ● Active │
│                                                      │
│ Formerly Harbourly Electricals Private Limited       │
│                                                      │
│ Telangana          Incorporated 23 Oct 1997          │
│ Paid-up capital    ₹4.29 Cr                          │
│                                                      │
│ CIN  U16488TG1997PTC100685                     Copy │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│ Manthan Logistics Private Limited          ● Active │
│                                                      │
│ Formerly Harbourly Trading Pvt Ltd                   │
│                                                      │
│ Telangana          Incorporated 5 Dec 2000           │
│ Paid-up capital    ₹3.28 Cr                          │
│                                                      │
│ CIN  U98736TG2000PTC157129                     Copy │
└──────────────────────────────────────────────────────┘
```

This is an excellent example to demonstrate during your interview because it explains why we made specific design decisions.

---

## Challenge 3 — Previous company names

**Difficulty — High**

There are 90 companies with previous names.

For example:

| User searches for | Actual current company |
|---|---|
| Everline Foods Pvt Ltd | Quillon Agro India Private Limited |
| Harbourly Electricals Private Limited | Manthan Logistics Private Limited |
| Bluepeak Chemicals Pvt Ltd | Nilgirica Steels India Private Limited |
| Yashodeep Infra Limited | Devgiri Healthcare India Limited |

Imagine someone searching for `Everline Foods`.

The search engine returns `Quillon Agro India Private Limited`.

Without an explanation, the user might think our search engine is broken.

### How we should solve it

Explicitly explain why the result appeared.

```text
Search: Everline Foods

┌─────────────────────────────────────────────────────┐
│ Quillon Agro India Private Limited         ● Active │
│                                                     │
│ ↳ Matched previous name                             │
│   Everline Foods Pvt Ltd                            │
│                                                     │
│ West Bengal  ·  Incorporated 1991                   │
│ U91543WB1991PTC100411                              │
└─────────────────────────────────────────────────────┘
```

This small design decision makes the search results much more trustworthy.

---

## Challenge 4 — A previous name is another company's current name

**Difficulty — Very high**

This is probably the trickiest search problem in the dataset.

I found that:

- 30 previous-name records exactly match another company's current name.
- That number increases to 53 when common abbreviations are standardised.
- Four previous names are each shared by two different companies.

### Real example

Search for `Indrayani Healthcare Private Limited`.

| Current company name | State | Why it matches |
|---|---|---|
| Indrayani Healthcare Private Limited | Maharashtra | Current name |
| Indrayani Healthcare Private Limited | Kerala | Current name |
| Jaldhara Trading Private Limited | West Bengal | Previous name |
| Rangoliya Chemicals Private Limited | Gujarat | Previous name |

All four companies are legitimate matches.

### How we should solve it

Our ranking system should:

1. Show exact current-name matches first.
2. Show exact previous-name matches next.
3. Clearly label previous-name matches.
4. Follow with less exact but relevant matches.

We must avoid hiding valid historical matches simply because current-name matches exist.

---

## Challenge 5 — Nearly identical company names

**Difficulty — High**

The dataset uses just 25 distinct first words across all 600 current company names.

Examples include:

- Chandika
- Kaveriya
- Manthan
- Bluepeak
- Vasundhra
- Yashodeep
- Orchidale
- Indrayani

These are repeatedly combined with industries such as Chemicals, Textiles, Logistics and Software.

For example, all four of these exist in the actual CSV:

- Harbourly Electricals Limited
- Harbourly Electricals Private Limited
- Harbourly Electricals India Limited
- Harbourly Electricals India Private Limited

There are also seven companies whose current names begin with `Manthan Logistics`.

### The problem

A poorly designed search algorithm might treat all four Harbourly companies as equivalent after removing words such as `India`, `Private` and `Limited`.

That would make precise searches unreliable.

### How we should solve it

Maintain two versions of each searchable name.

| Version | Example | Purpose |
|---|---|---|
| Original name | Harbourly Electricals India Private Limited | Display |
| Standardised search name | harbourly electricals india private limited | Accurate matching |

We can give common legal suffixes lower importance during broader searches while retaining their importance when the user explicitly enters them.

We should preserve the original company name exactly as supplied.

---

## Challenge 6 — Spelling mistakes and fuzzy search

**Difficulty — High**

FileSure specifically mentions that they will test misspelled names.

Some of the names in this dataset are particularly easy to misspell.

| User might type | Intended name |
|---|---|
| `Chandkia Textiles` | Chandika Textiles |
| `Kaveria Chemicals` | Kaveriya Chemicals |
| `Manthan Logistcs` | Manthan Logistics |
| `Vasundhara Agro` | Vasundhra Agro |
| `Indrayni Healthcare` | Indrayani Healthcare |
| `Sahyadriya Helthcare` | Sahyadriya Healthcare |
| `Falconry Softwre` | Falconry Software |

A basic substring search will fail on these inputs.

I tested `Chandkia Textiles` against the dataset using straightforward text matching. It returned zero results, even though five current company names begin with the correctly spelled `Chandika Textiles`.

### How we should solve it

Implement controlled fuzzy matching.

Two possible approaches are:

| Approach | Advantages | Disadvantages |
|---|---|---|
| Fuse.js | Quick integration and configurable matching | Requires careful ranking and threshold testing |
| Custom edit-distance algorithm | Greater control and explainability | More implementation and testing work |

My recommendation is to start with a hybrid approach using explicit matching rules followed by a tested fuzzy search fallback.

We should also handle:

- Missing letters
- Extra letters
- Swapped letters
- Incorrect letters
- Partial words
- Reversed word order

The last two are useful enhancements beyond the explicit requirements.

We must avoid making fuzzy search so permissive that unrelated companies appear for meaningless queries.

---

## Challenge 7 — Abbreviations and punctuation

**Difficulty — Medium**

The dataset contains several variations in naming conventions.

| Pattern | Occurrences |
|---|---:|
| Current names containing `Private Limited` | 506 |
| Current names without `Private` | 94 |
| Previous names containing `Pvt Ltd` | 35 |
| Current names containing `(India)` | 20 |
| Current names containing `India` with or without parentheses | 211 |

For example:

`Orchidale Electricals (India) Private Limited`

Someone might search using:

- `orchidale electricals india private limited`
- `Orchidale Electricals India Pvt Ltd`
- `ORCHIDALE ELECTRICALS`
- `Orchidale Electricals (India)`
- `  Orchidale    Electricals  `

### How we should solve it

Before searching, standardise the input.

```text
Original input
"  Orchidale Electricals (India) Pvt. Ltd.  "
                       ↓
Convert to lowercase
                       ↓
Clean punctuation and extra spaces
                       ↓
Expand common abbreviations
                       ↓
"orchidale electricals india private limited"
```

The same standardisation should be applied to the searchable dataset.

This technique is called **text normalisation**.

---

## Challenge 8 — Company number search

**Difficulty — Medium**

All 600 company numbers are unique, and every one contains 21 characters.

For example:

```text
U16488TG1997PTC100685
```

Users might enter:

| Input | Expected behaviour |
|---|---|
| `U16488TG1997PTC100685` | Exact company |
| `u16488tg1997ptc100685` | Same company |
| ` U16488TG1997PTC100685 ` | Same company |
| `100685` | Relevant number match |
| `U16488TG1997PTC100686` | Possible correction |
| `999999999999999` | No relevant results |

### Important technical decision

Company numbers should have separate matching rules from company names.

A registration number identifies a specific legal entity. We shouldn't silently return an approximate number as though it were an exact match.

For a single-character mistake, we could display:

> **No exact company number found.**
>
> Did you mean `U16488TG1997PTC100685`?

This demonstrates careful handling of potentially important business information.

---

## Challenge 9 — Filters and search working together

**Difficulty — Medium**

Users should be able to:

- Search without filters.
- Filter without entering a search.
- Combine search with state.
- Combine search with status.
- Combine all three.
- Remove filters individually.
- Reset everything.

We already have some verified expected results from the actual CSV.

| Search | State | Status | Expected count |
|---|---|---|---:|
| Empty | All | All | 600 |
| Empty | Karnataka | All | 62 |
| Empty | All | Active | 339 |
| Empty | Karnataka | Active | 35 |
| Empty | Telangana | Active | 24 |
| Manthan Logistics | Telangana | Active | 2 |
| Chandika Textiles | Karnataka | Active | 1 |

These will be useful reference cases when we test our implementation.

---

## Challenge 10 — Empty, invalid and extremely long inputs

**Difficulty — Medium**

FileSure explicitly mentions testing these situations.

| Scenario | Recommended behaviour |
|---|---|
| Empty search | Show all companies with pagination |
| Only spaces | Treat as empty search |
| Single character | Use controlled prefix matching |
| Random characters | Helpful no-results message |
| Only punctuation | Ask for a valid name or number |
| Extremely long input | Handle gracefully with a reasonable length limit |
| No results due to filters | Suggest clearing filters |
| CSV fails to load | Show an error and retry option |
| Empty previous name | Hide the previous-name field |

We should also make sure that long company names and registration numbers display correctly on smaller screens.

---

# 3. What I discovered by testing basic search approaches

I ran a preliminary analysis using the 90 previous-name records to see how different search approaches behave.

| Search approach | Correct company found | Correct company missed |
|---|---:|---:|
| Search current name only | 0/90 | 90 |
| Search current and previous names | 90/90 | 0 |
| Search both with abbreviation normalisation | 90/90 | 0 |

However, there is another important finding.

After standardising abbreviations and punctuation, 56 of those 90 previous-name searches return multiple matching records.

This means that finding matches is only one part of the problem. **Ranking and explaining those matches are equally important.**

These were preliminary dataset checks. We haven't built or tested the final search engine yet.

---

# 4. How our search engine should work

I recommend building a **hybrid search engine** with explicit priorities.

```text
                    User enters query
                            │
                            ▼
                  Normalise user input
                            │
                            ▼
                  Identify query type
                            │
             ┌──────────────┴──────────────┐
             ▼                             ▼
       Company number                 Company name
             │                             │
       Exact matching              Current name search
       Partial matching            Previous name search
       Typo suggestions            Partial matching
                                   Fuzzy matching
             │                             │
             └──────────────┬──────────────┘
                            ▼
                  Apply selected filters
                            │
                            ▼
                  Rank relevant results
                            │
                            ▼
                  Remove repeated IDs
                            │
                            ▼
                  Explain match reasons
                            │
                            ▼
                     Display results
```

## Search ranking priorities

| Priority | Match type |
|---:|---|
| 1 | Exact company number |
| 2 | Exact current company name |
| 3 | Exact previous company name |
| 4 | Standardised name match |
| 5 | Strong prefix or complete-word match |
| 6 | Partial name match |
| 7 | High-confidence spelling correction |
| 8 | Lower-confidence relevant match |

We should test and refine these priorities using actual search examples.

I would avoid automatically putting active companies above more relevant companies. A customer may specifically be investigating a company that has been struck off.

---

# 5. What technology should we use?

After examining the dataset, I would simplify our architecture.

The entire CSV is approximately 61 KB. A backend and database would add unnecessary complexity for this assignment.

## Recommended technology stack

| Technology | Responsibility | Reason |
|---|---|---|
| React | User interface | Component-based development |
| TypeScript | Application logic | Type safety and maintainability |
| Vite | Build system | Fast development |
| Tailwind CSS | Styling | Consistent responsive design |
| Papa Parse | CSV processing | Reliable CSV parsing |
| Fuse.js | Fuzzy matching | Configurable approximate search |
| Custom ranking logic | Search relevance | Control over match priorities |
| Lucide React | Icons | Consistent professional appearance |
| Vitest | Automated testing | Verify search accuracy |
| Vercel | Hosting | Straightforward deployment |
| GitHub | Version control | Required submission |

### What we don't need

- MongoDB
- PostgreSQL
- Firebase
- Python backend
- OpenAI API
- Machine learning models
- Vector databases
- User authentication

We can complete the entire application using browser-based processing.

If FileSure asks during the interview how we would handle 40 lakh companies, we can explain how we would move searching and indexing to a backend at that scale.

That would demonstrate architectural judgement.

---

# 6. Proposed website design

I recommend creating a **professional business search platform** that feels consistent with FileSure's existing brand.

### Design direction

- White and subtle off-white backgrounds.
- FileSure-inspired purple accents.
- Dark navy typography.
- Clear status indicators.
- Minimal shadows and borders.
- High readability.
- Generous spacing.
- Responsive mobile layout.
- No unnecessary animations or decorative dashboards.

### Desktop layout concept

```text
┌─────────────────────────────────────────────────────────────────┐
│  FILESURE    │ Company Search                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Company Search                                                 │
│  Find companies by registered name, former name or CIN          │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ 🔍  Manthan Logistics                               ×    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  [ Telangana  ▼ ]  [ Active  ▼ ]            Clear all filters   │
│                                                                 │
│  2 companies found                         Sort by relevance ▼  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Manthan Logistics Private Limited              ● Active   │  │
│  │ Formerly Harbourly Electricals Private Limited            │  │
│  │                                                           │  │
│  │ Telangana          23 Oct 1997          ₹4.29 Cr           │  │
│  │ State              Incorporated         Paid-up capital   │  │
│  │                                                           │  │
│  │ U16488TG1997PTC100685                               Copy  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Manthan Logistics Private Limited              ● Active   │  │
│  │ Formerly Harbourly Trading Pvt Ltd                        │  │
│  │                                                           │  │
│  │ Telangana          05 Dec 2000          ₹3.28 Cr           │  │
│  │ State              Incorporated         Paid-up capital   │  │
│  │                                                           │  │
│  │ U98736TG2000PTC157129                               Copy  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

We can refine this layout during the design stage.

---

# 7. Features we should prioritise

We should divide features according to their importance and the assignment's time estimate.

## P0 — Mandatory requirements

These must work correctly before we add anything else.

- [ ] Search all 600 companies.
- [ ] Current company name search.
- [ ] Previous company name search.
- [ ] Registration number search.
- [ ] Spelling mistake handling.
- [ ] State filtering.
- [ ] Status filtering.
- [ ] Combined filtering.
- [ ] Differentiate identical companies.
- [ ] Helpful no-results experience.
- [ ] Mobile responsiveness.
- [ ] Public deployment.

## P1 — High-value improvements

These would be my recommendations for making our submission competitive.

- [ ] Intelligent relevance ranking.
- [ ] Highlight matched text.
- [ ] Previous-name match indicators.
- [ ] Spelling correction suggestions.
- [ ] Copy company number button.
- [ ] Indian currency formatting.
- [ ] Result count.
- [ ] Pagination.
- [ ] Clear individual filters.
- [ ] Keyboard accessibility.
- [ ] Automated search tests.
- [ ] Professional README.

## P2 — Optional enhancements

Only if the core application is complete and thoroughly tested.

- [ ] Shareable search URLs.
- [ ] Sort by incorporation date.
- [ ] Sort by paid-up capital.
- [ ] Side-by-side company comparison.
- [ ] Recent searches.

I particularly like the idea of **side-by-side company comparison** because we discovered eight pairs of companies with identical names, states and statuses. It solves a genuine problem in this dataset.

However, we should only add it if time permits.

---

# 8. How we should test our project

Before writing the main search logic, we should define what correct behaviour looks like.

Here are some initial test cases based on the actual dataset.

| ID | Test input | Expected outcome |
|---|---|---|
| T01 | `Chandika Textiles` | Five matching current companies |
| T02 | `Chandika Textiles Private Limited` | Three exact current-name matches ranked first |
| T03 | `Chandkia Textiles` | Recover Chandika Textiles matches |
| T04 | `Everline Foods Pvt Ltd` | Find Quillon Agro India Private Limited |
| T05 | `Everline Foods Private Limited` | Same previous-name match |
| T06 | `Indrayani Healthcare Private Limited` | Two exact current and two exact historical matches |
| T07 | `Manthan Logistics` | Seven matching current companies |
| T08 | `Manthan Logistics` + Telangana + Active | Two companies |
| T09 | `U16488TG1997PTC100685` | Exactly one company |
| T10 | `u16488tg1997ptc100685` | Same company |
| T11 | `Orchidale Electricals India Pvt Ltd` | Find the corresponding `(India)` company |
| T12 | Karnataka + Active | 35 companies |
| T13 | All states + Active | 339 companies |
| T14 | `zzzzzzz` | No relevant matches |
| T15 | Empty search and filters | All 600 companies available |
| T16 | Extremely long input | No crash or broken layout |
| T17 | `U16488TG1997PTC100686` | Suggest the nearby company number without claiming an exact match |

We should eventually automate these tests and expand them.

We can also automatically check every exact company number, every current name and every previous name against the dataset.

This would give us much stronger evidence that our application works.

---

# 9. How we can maximise our evaluation score

Remember their marking scheme.

| Category | Marks | Our strategy |
|---|---:|---|
| AI steering | 35 | Analyse data, challenge recommendations, test assumptions and correct AI mistakes |
| System architecture | 20 | Modular design, separate search logic, appropriate technology choices |
| Functionality | 20 | Accurate ranking, comprehensive tests and edge-case handling |
| Presentation | 15 | Understand and explain every major decision naturally |
| Design | 10 | Professional, accessible, responsive interface |
| **Total** | **100** | |

Your decision to ask for a complete dataset analysis before starting development is already a good example of AI steering.

We have identified several problems that a generic implementation might overlook.

Throughout development, we should preserve our original conversations, document genuine problems we encounter and understand how we resolve them. We shouldn't manufacture mistakes for the submission.

---

# 10. Our proposed development roadmap

| Phase | Objective | Status |
|---|---|---|
| 1 | Understand internship requirements | ✅ Completed |
| 2 | Analyse all 600 companies | ✅ Completed |
| 3 | Identify challenges and edge cases | ✅ Completed |
| 4 | Finalise product requirements and design | Next |
| 5 | Design search algorithm and test cases | Pending |
| 6 | Set up project architecture | Pending |
| 7 | Implement search and filters | Pending |
| 8 | Build responsive interface | Pending |
| 9 | Test and debug | Pending |
| 10 | Review accessibility and performance | Pending |
| 11 | Deploy and prepare GitHub repository | Pending |
| 12 | Export AI conversations and prepare demonstration | Pending |

# My final recommendation

We should approach this as a genuine product engineering assignment.

The three things I would focus on most are:

1. **Search accuracy** — finding the correct companies despite spelling mistakes, abbreviations and name changes.
2. **Trust and clarity** — helping customers understand why each result appeared and how to distinguish similar companies.
3. **Engineering judgement** — making sensible technical decisions, validating AI-generated work and understanding the entire implementation.

The dataset is small enough that we can thoroughly test it, yet challenging enough to demonstrate strong problem-solving skills.

**My recommendation is to finalise the UI/UX and search behaviour before starting development.** We now have enough evidence from the actual dataset to design a solution specifically for FileSure's problem.

No application code has been written yet, and your original CSV remains unchanged.

---

## 10 · User · 2026-12-31 10:12:00 UTC

Okay, let's finalise the UI/UX and search behaviour before we start coding. Show me how the website should look and explain how each feature will work.

---

## 11 · Codex progress · 2026-12-31 10:12:05 UTC

I’ll use the visualization skill to make a clickable design preview with real CSV records. You’ll be able to try the tricky searches and compare the desktop and mobile layouts before we start building the app.

---

## 12 · Codex · 2026-12-31 10:17:04 UTC

# FileSure — Final UI/UX Proposal

I recommend building a **clean, professional company search engine** that feels like a feature FileSure could integrate into its existing website.

I've prepared an interactive design preview using all 600 companies from your CSV. You can actually search, apply filters, try spelling mistakes and switch between desktop and mobile layouts.

This is a design prototype. We haven't started the production application yet.

## 1. Interactive website preview

Use the **Preview dropdown** to explore different situations, including identical companies, previous names, spelling mistakes and unsuccessful searches. You can also type your own queries.

`filesure-search-preview.html`

## 2. Final design direction

The interface follows FileSure's existing visual identity.

| Design element | Our decision |
|---|---|
| Primary colour | FileSure-inspired purple |
| Background | Soft off-white |
| Typography | Modern, readable sans-serif |
| Search area | Prominent search bar with subtle architectural illustration |
| Results | Individual company cards |
| Status | Colour-coded badges with text |
| Layout | Responsive desktop and mobile |
| Animations | Subtle transitions and interaction feedback |

The intended audience includes chartered accountants, lawyers and business owners. They should immediately understand how to use the application.

## 3. How each feature will work

### A. Homepage and search bar

When someone first opens the actual website, they will see:

- A prominent search bar.
- State and status filters.
- All 600 companies, paginated.
- Alphabetically ordered results.
- A search tips option.

The search bar will accept current names, previous names and company numbers through a single input.

Results will update automatically as the user types, without reloading the page.

### B. Intelligent search and ranking

This will be the most important functionality in our project.

Suppose someone searches for `Kaveriya Chemicals Private Limited`.

Our search engine will prioritise results in this order.

| Priority | Match type |
|---:|---|
| 1 | Exact company number |
| 2 | Exact current company name |
| 3 | Exact previous company name |
| 4 | Standardised name or abbreviation |
| 5 | Prefix and complete-word matches |
| 6 | Partial matches |
| 7 | Relevant spelling corrections |

We will preserve all legitimate matches and avoid displaying unrelated results.

### C. Spelling mistake handling

Try selecting **Spelling mistake** in the preview.

The user enters `Chandkia Textiles`, which contains swapped letters.

Our application recognises the likely intended name and displays relevant Chandika Textiles companies.

The user also receives clear feedback that approximate matches are being displayed.

We'll support:

- Missing letters.
- Additional letters.
- Incorrect letters.
- Swapped letters.
- Capitalisation differences.
- Extra spaces.
- Common company abbreviations.

The prototype demonstrates basic typo handling. We'll refine the matching thresholds during implementation and testing.

### D. Previous-name search

Try searching for `Everline Foods`.

The result will be **Quillon Agro India Private Limited**, its current registered name.

The result card will explicitly display:

> **Matched former name** · Everline Foods Pvt Ltd

This explains why a seemingly unrelated company appeared.

If a previous name also belongs to another company's current name, both legitimate matches will be displayed with appropriate labels.

### E. Company result cards

Every company card will contain the following information.

| Information | Purpose |
|---|---|
| Registered company name | Primary identification |
| Previous name | Historical identification |
| Status badge | Current company status |
| State | Geographic identification |
| Incorporation date | Differentiate similar companies |
| Paid-up capital | Additional business information |
| CIN | Unique identification |
| Copy button | Quickly copy the registration number |

This layout directly addresses the eight pairs of companies we discovered with identical names, states and statuses.

We will also highlight matching text so users can quickly understand the results.

### F. Company status indicators

We'll use consistent colours throughout the application.

- 🟢 **Active**
- 🔵 **Amalgamated**
- 🔴 **Strike Off**
- 🟠 **Under Liquidation**

Every badge will include a written label so that users don't have to rely on colour alone.

### G. State and status filters

The filters will work independently and together.

For example, using the actual dataset:

| User action | Results |
|---|---:|
| Opens website | 600 |
| Selects Karnataka | 62 |
| Selects Active as well | 35 |
| Searches Chandika Textiles | 1 |

Users can clear filters without losing their search query.

If filters hide relevant companies, we'll explain that and provide a one-click recovery option.

### H. Company number search

Try these two queries in the preview.

**Correct number**

`U16488TG1997PTC100685`

**Incorrect number**

`U16488TG1997PTC100686`

The first returns the exact company. The second suggests a possible correction.

This distinction matters because a company number uniquely identifies a legal entity. We should never silently treat an incorrect number as an exact match.

### I. Sorting

The application will provide four sorting options.

- **Relevance** — best matching companies first.
- **Name A–Z** — alphabetical order.
- **Newest first** — most recently incorporated companies.
- **Oldest first** — earliest incorporated companies.

Relevance will be the default during searches.

### J. No-results experience

We will distinguish between three different situations.

| Situation | Application response |
|---|---|
| No matching company | Suggest checking spelling or shortening the query |
| Filters are hiding matches | Offer to remove filters and reveal matches |
| Invalid or excessively long input | Explain how to correct the input |

The user should always understand what happened and what they can do next.

### K. Mobile experience

Switch to **Mobile** in the interactive preview.

On smaller screens:

- The search bar occupies the full available width.
- Filters move below the search bar.
- Company information rearranges into two columns.
- Long company names wrap naturally.
- Registration numbers remain visible.
- Buttons remain easily tappable.

I've checked the preview at widths from 320px to 1,024px.

---

## 4. Additional features worth including

These are improvements I recommend for the final implementation, subject to completing the core features first.

| Feature | Benefit | Priority |
|---|---|---|
| Match highlighting | Explains search relevance | High |
| Copy CIN | Practical business utility | High |
| Keyboard shortcuts | Faster navigation | High |
| Shareable search URLs | Share a filtered company search | High |
| Pagination | Manage large result sets | High |
| Search suggestions | Reduce typing errors | Medium |
| Compare two companies | Differentiate near-identical companies | Medium |
| Recent searches | Convenient repeat searches | Low |

The preview demonstrates the primary interactions. Shareable URLs, comparison, recent searches and advanced suggestions are reserved for the implementation stage.

## 5. What we should avoid

We have an approximately three-hour assignment, so I would avoid spending development time on:

- Login and signup pages.
- AI chatbots.
- Unnecessary dashboards.
- Decorative charts.
- Complex animations.
- Unrelated financial analysis.
- Backend infrastructure that the dataset doesn't require.

Every feature should contribute to helping someone find and identify the correct company.

## 6. Final product decisions

| Category | Final recommendation |
|---|---|
| Application | Single-page company search |
| Design | FileSure-inspired professional interface |
| Search | Hybrid exact, partial and fuzzy matching |
| Data processing | Browser-based |
| Unique identifier | Company number |
| Results per page | 10 in production, 4 in the preview |
| Filters | State and status |
| Sorting | Relevance, alphabetical and incorporation date |
| Currency | Indian lakh and crore formatting |
| Mobile support | Fully responsive |
| Testing | Automated search and filter tests |
| Deployment | Vercel |
| Repository | Public GitHub repository |

**My recommendation is to proceed with this design.** It addresses the actual challenges we discovered in the dataset, keeps the interface straightforward and gives us several meaningful engineering decisions to explain during the interview.

The next development phase should begin with the search engine and automated test cases, followed by implementing this interface.
