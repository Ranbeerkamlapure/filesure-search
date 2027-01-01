# Codex conversation 2 of 2 — Development, testing and deployment

> Direct text export of the recorded conversation through 2027-01-01 11:59:17 UTC. Includes user messages, progress updates and replies. Local links and attachments are shown by filename or repository path. Images, tool logs and system metadata are excluded.

> This session continues [the planning conversation](01-planning-and-design.md). Earlier messages appear once in that file.

---

## 1 · User · 2026-12-31 10:22:23 UTC

As you already read about the all the rules and regulations. So they will be evaluating by how I actually use the AI to build this complete project. So I want that strategy, complete strategy like how I should think and prompt the chat, prompt the AI to build this complete project. I want those strategies like from where should I start the project? Like first building the databases or what to do? I have no literally idea. So they are going to be counter question me every time. So if I build with you even, they are going to ask me a feature. So I want to build this feature by feature project so that and also I will be making some notes, handwritten notes so that I will be white coding this obviously. They explicitly told that use the AI tools. So I'm gonna heavily using AI tools and in fact I will be, I'm gonna use the AI tools only but in a very strategic way, you know, like prompt by prompt, how to prompt, at what time I should prompt it, you know. I have no idea about it. So I need your guidance

---

## 2 · Codex progress · 2026-12-31 10:22:32 UTC

I’d start with one small feature you can explain end to end, finding a company by its exact number. I’ll put together a prompt-by-prompt guide and use the PDF skill to make a printable worksheet for your handwritten notes. I’ll leave the app untouched.

---

## 3 · Codex progress · 2026-12-31 10:23:42 UTC

The guide now breaks the build into a three-hour sequence, with a prompt and a check for each step. I’ve also included a real example from the preview where five results appeared for a name with four exact matches. It’s a useful way to practise deciding whether the AI made a mistake before asking it to change the code.

---

## 4 · Codex · 2026-12-31 10:26:24 UTC

Ranbeer, I understand exactly what you want to achieve. You want to use AI extensively to build the project while developing enough understanding to confidently defend every decision during the interview.

**You can let AI write virtually all the code. Your responsibility is to direct it, question it, test it and understand what it produces.**

That's precisely what FileSure's evaluation criteria reward.

I've prepared two resources specifically for you.

- Complete AI prompting playbook — step-by-step prompts for the entire project (`FileSure build playbook.md`)
- A four-page printable worksheet for your handwritten notes, testing, debugging and interview preparation.

`FileSure practice sheets.pdf`

Now, let me explain how we are going to approach this together.

# 1. Understand your role in this project

Imagine that you are the project lead and I am your software development team.

| Your responsibility | AI's responsibility |
|---|---|
| Understand the problem | Suggest technical solutions |
| Decide which feature to implement | Write the code |
| Decide expected behaviour | Implement that behaviour |
| Question technical decisions | Explain alternatives and trade-offs |
| Manually test the application | Write and run automated tests |
| Identify unexpected behaviour | Investigate and fix bugs |
| Understand the architecture | Explain how components connect |
| Approve the final result | Assist with deployment |

You don't need to memorise every line of code.

However, you should understand what each important part does, why it exists, how it connects to other parts and what could happen if it fails.

Remember their marking scheme.

| Criteria | Marks |
|---|---:|
| **AI steering** | **35** |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |

AI steering, architecture and presentation together account for **70 out of 100 marks**.

Your understanding and decision-making deserve considerable attention.

---

# 2. Where should we actually start?

You asked whether we should start by building a database.

**We don't need a database for this particular project.**

We have already established that:

- There are only 600 companies.
- The CSV is approximately 61 KB.
- Customers only need to search and view information.
- Nobody needs to register, edit companies or upload new records.
- The dataset is supplied and static.

Therefore, we can load the CSV directly into the browser and perform the searches locally.

### Our proposed architecture

```text
                 companies.csv
                       │
                       ▼
              Read and validate data
                       │
                       ▼
              Prepare searchable data
                       │
                       ▼
User input ─────► Search engine
                       │
                       ▼
                 Rank matches
                       │
                       ▼
              Apply state and status
                       │
                       ▼
               Sort and paginate
                       │
                       ▼
              Display company cards
```

### Write this in your notebook

**Decision 01 — Database**

- Problem: Store and search 600 companies.
- Options: CSV, SQL database, MongoDB.
- Chosen approach: Browser-based CSV processing.
- Reason: Small, static dataset with read-only operations.
- Limitation: All supplied data is accessible to visitors.
- Future improvement: Backend and indexed database for millions of companies.

### Possible interview counterquestion

**Interviewer:** What if we increase the dataset from 600 companies to 40 lakh companies?

You should understand that downloading and searching millions of records in a browser would introduce substantial loading, memory and processing costs. At that scale, we would consider server-side searching, database indexes and server-side pagination.

That's how you should prepare for every architectural decision.

---

# 3. Our complete development strategy

We will follow a feature-by-feature development approach.

We won't ask AI to generate the entire application in one prompt.

| Phase | What we build | Estimated time |
|---|---|---:|
| 0 | Project planning and working agreement | 5 min |
| 1 | Project setup and CSV loading | 15 min |
| 2 | Exact company number search | 15 min |
| 3 | Current company name search | 15 min |
| 4 | Previous company name search | 15 min |
| 5 | Intelligent fuzzy search | 25 min |
| 6 | State and status filters | 15 min |
| 7 | Professional UI and mobile design | 25 min |
| 8 | Sorting, pagination and edge cases | 10 min |
| 9 | Testing and debugging | 25 min |
| 10 | Documentation and deployment preparation | 15 min |
| | **Total estimated development time** | **3 hours** |

These are development estimates. Since you're also learning and taking notes, allow additional time for that, deployment, video recording and submission.

We've already completed much of the initial planning.

---

# 4. The five-step strategy you should follow for EVERY feature

This is the most important habit I want you to develop.

```text
            1. THINK
                ↓
            2. PROMPT
                ↓
            3. UNDERSTAND
                ↓
            4. TEST
                ↓
            5. REVIEW AND IMPROVE
                ↓
           Next feature
```

## Step 1 — Think

Before asking AI to implement anything, ask yourself:

- What problem am I solving?
- What should the user experience?
- What could possibly go wrong?
- How will I know whether it works?

Even if you have very little technical knowledge, you can answer these from a customer's perspective.

## Step 2 — Prompt

Give the AI a specific task with clear expectations and boundaries.

## Step 3 — Understand

After AI generates the code, ask it to explain the functionality using a real example from your dataset.

## Step 4 — Test

Open the application yourself. Try correct inputs, incorrect inputs and unexpected inputs.

## Step 5 — Review and improve

Compare what happened with what you expected. Investigate discrepancies and make corrections.

Only then move to the next feature.

---

# 5. Exactly how you should prompt AI, phase by phase

You can use the following prompts as starting points. Adapt them according to what you actually understand and observe during development.

## Phase 0 — Establish the working agreement

### Objective

Make AI behave like a development assistant and technical mentor.

### Your first prompt

> We have completed the requirements analysis, CSV analysis and initial UI/UX planning for the FileSure Company Search project.
>
> I want to build this application feature by feature because I need to understand the complete system and explain it during a technical interview.
>
> For every feature:
>
> 1. Explain what we are building and why.
> 2. Explain any important technical decisions in beginner-friendly language.
> 3. Implement only the requested feature.
> 4. Explain which files were created or modified.
> 5. Run relevant tests and show the actual results.
> 6. Give me manual test cases to perform myself.
> 7. Ask me one technical counterquestion to check my understanding.
>
> Wait for me before moving to the next feature. Avoid unnecessary complexity and explain any mistakes or limitations honestly.
>
> First, inspect the current project folder and explain how we should organise the project. Do not write code yet.

### What you should learn

- What frontend development means.
- What a backend does.
- What a component is.
- What a search function does.
- How different files communicate.

---

## Phase 1 — Project setup and loading the dataset

### Objective

Get a working webpage that successfully reads all 600 companies.

We don't need a beautiful interface at this stage.

### Implementation prompt

> Let's set up the project using React, TypeScript and Vite.
>
> Create a clean and simple folder structure, install the necessary dependencies and load the provided companies.csv using a CSV parser.
>
> Validate the mandatory columns, handle missing previous names and check that company numbers are unique.
>
> Display the total number of successfully loaded companies on a basic webpage.
>
> Do not implement search, filters or the final UI yet.
>
> Explain each dependency, why we need it and how the CSV becomes usable data inside the application.

### Expected output

```text
FileSure Company Search

Companies loaded successfully: 600
```

That is enough for this phase.

### Your follow-up prompt

> Explain the complete journey of one company record from the CSV file to the browser. Use an actual company from our dataset. Assume I am a beginner and explain what would happen if a required column was missing.

### Your handwritten notes

| Topic | Understanding |
|---|---|
| React | Builds the user interface |
| TypeScript | Helps detect incorrect data types |
| Vite | Runs and builds the frontend project |
| CSV parser | Converts CSV text into usable records |
| Validation | Checks whether the loaded data is usable |

### Interview questions

- Why did you choose React?
- Why use TypeScript?
- What is a CSV parser?
- What happens if the CSV fails to load?
- Why is the company number stored as text?

---

## Phase 2 — Exact company number search

### Why start with this feature?

Every company number is unique.

This makes it the easiest feature to verify objectively. We can understand the entire search process without dealing with complicated spelling corrections.

### Implementation prompt

> Now implement only exact company-number search.
>
> Create a search input connected to the loaded company data. Keep the search logic separate from the React UI so that it can be independently tested.
>
> Ignore uppercase and lowercase differences and unnecessary spaces.
>
> Display the matched company name, company number, state and status.
>
> If there is no exact match, display an appropriate message.
>
> Write automated tests covering all 600 company numbers and invalid inputs. Do not implement name search or fuzzy matching yet.

### Test it yourself

| Input | Expected result |
|---|---|
| `U16488TG1997PTC100685` | Manthan Logistics Private Limited |
| `u16488tg1997ptc100685` | Same company |
| `U16488TG1997PTC100686` | No exact match |
| `123456789` | No exact match |

### Understanding prompt

> Trace exactly what happens when I type U16488TG1997PTC100685, starting from the input field until the result appears. Explain the purpose of every major function involved without explaining individual lines unnecessarily.

### Interview counterquestion

Why did you separate the search logic from the UI?

Understand that independent search logic is easier to test, maintain and modify without affecting the visual interface.

---

## Phase 3 — Current company name search

### Think before prompting

We already discovered that 308 companies share an identical registered name with another company.

Therefore, our search cannot assume that a name uniquely identifies a company.

### Implementation prompt

> Extend the existing search engine to support current company names.
>
> Our dataset contains 600 companies but only 424 distinct current names. Multiple companies can have exactly the same name.
>
> Preserve all matching companies using their company numbers as unique identifiers.
>
> Support exact names, partial names, different capitalisation, additional spaces and common abbreviations such as Pvt Ltd.
>
> Prioritise exact matches while retaining relevant partial matches.
>
> Preserve original registered names for display. Do not implement fuzzy matching yet.
>
> Add tests and ensure the previous company-number search still works.

### Manual testing

| Search | Expected behaviour |
|---|---|
| `Chandika Textiles` | Five current-name matches |
| `Chandika Textiles Private Limited` | Three exact matches first |
| `CHANDIKA TEXTILES` | Same relevant companies |
| `Manthan Logistics` | Seven current-name matches |

### Critical thinking prompt

> What would go wrong if we used company names as unique identifiers instead of company numbers? Demonstrate the problem using an actual example from our CSV.

This is a strong prompt because it connects a technical decision with evidence from the dataset.

---

## Phase 4 — Previous company name search

### Implementation prompt

> Implement previous-name search using the old_name column.
>
> We have 90 companies with historical names. Some previous names also match other companies' current names.
>
> An exact current-name match should rank above an exact previous-name match. Both must remain visible.
>
> Clearly indicate when a result was found through a previous name.
>
> Avoid displaying the same company twice when both fields match. Use company_number for deduplication.
>
> Test this using Everline Foods Pvt Ltd and Indrayani Healthcare Private Limited.

### Manual testing

Search for:

`Everline Foods Pvt Ltd`

Expected company:

**Quillon Agro India Private Limited**

Now search for:

`Indrayani Healthcare Private Limited`

We expect:

- Two exact current-name matches.
- Two exact previous-name matches.
- Potentially additional broader matches after those four.

### Your counterquestion to AI

> How does the application know whether a company matched through its current name or previous name? What information does the search function return to the UI to explain this?

You are now learning how the different parts of the system communicate.

---

## Phase 5 — Fuzzy search and intelligent ranking

This is where I want you to demonstrate particularly strong AI steering.

Don't immediately ask AI to implement a fuzzy search library.

First, ask it to evaluate alternatives.

### Prompt 1 — Research the approach

> Our existing search handles exact names, partial names, company numbers and previous names.
>
> Now we need to support spelling mistakes.
>
> Compare Fuse.js with a custom edit-distance-based approach for our specific dataset of 600 companies.
>
> Consider search accuracy, false positives, implementation complexity, performance, explainability and the three-hour assignment scope.
>
> Use examples from our actual CSV to illustrate where each approach might fail.
>
> Do not implement anything yet. Help me make an informed decision.

### What you should understand

| Concept | Simple meaning |
|---|---|
| Fuzzy search | Finding approximately matching text |
| Edit distance | Number of changes needed to transform one string into another |
| Threshold | How much difference we allow |
| Ranking | Deciding which result appears first |
| False positive | An unrelated company appears |
| False negative | A relevant company is missed |

### Prompt 2 — Implement the chosen approach

Once you evaluate the alternatives, adapt this prompt to your actual decision.

> Implement the selected fuzzy matching approach while protecting exact matches and previous-name ranking.
>
> Handle missing letters, extra letters, incorrect letters and adjacent swapped letters.
>
> Common words such as Private and Limited should not cause unrelated companies to appear.
>
> Company-number corrections must appear as suggestions and must not be presented as exact matches.
>
> Test the following inputs and show me the actual ranked results.

### Test cases

| Input | Intended result |
|---|---|
| `Chandkia Textiles` | Chandika Textiles |
| `Manthan Logistcs` | Manthan Logistics |
| `Kaveria Chemicals` | Kaveriya Chemicals |
| `Indrayni Healthcare` | Indrayani Healthcare |
| `zzzzzzz` | No relevant results |

### Prompt 3 — Challenge the implementation

> Review our fuzzy matching critically. Find examples where it returns unrelated companies, misses valid companies or ranks an approximate match above an exact match. Report actual failures separately from theoretical possibilities. Do not change the code yet.

This is the type of interaction that demonstrates good AI steering.

You are checking the AI's work independently and asking for evidence.

---

## Phase 6 — State and status filters

### Implementation prompt

> Implement state and status filters using values derived directly from our CSV.
>
> Filters must work independently, together and alongside every supported search method.
>
> Apply filtering before pagination. Clearing filters should preserve the search query, and clearing the query should preserve filters.
>
> Differentiate between no matching companies and companies hidden by filters.
>
> Add automated tests using independently verified dataset counts.

### Manual test sequence

| Action | Expected count |
|---|---:|
| Open application | 600 |
| Select Karnataka | 62 |
| Select Active | 35 |
| Search Chandika Textiles | 1 |
| Reset everything | 600 |

### Interview counterquestion

Why should filtering happen before pagination?

Imagine you first select ten companies from 600 and then apply Karnataka filtering. You might incorrectly display only two Karnataka companies even though 62 exist in the dataset.

The correct process is to filter the complete dataset first and then divide the results into pages.

---

## Phase 7 — Build the professional UI

At this point, the majority of the functionality should already be working.

### Implementation prompt

> Now implement our previously agreed FileSure-inspired UI design while preserving the existing search and filtering behaviour.
>
> Create a professional interface for chartered accountants, lawyers and business owners.
>
> Include a prominent search bar, state and status filters, result count, responsive company cards, highlighted matches, previous-name explanations, status badges, incorporation dates, Indian currency formatting and copyable company numbers.
>
> Ensure that companies with identical names, states and statuses remain distinguishable.
>
> Follow the approved prototype, excluding the prototype-only scenario selector and device switch.
>
> Test desktop and mobile layouts. Do not modify the search algorithm unless a specific issue requires it.

### Design review prompt

> Review the implemented interface from the perspective of a first-time customer. Identify confusing interactions, unnecessary information, readability problems, accessibility issues and mobile layout problems. Prioritise findings by their impact on the customer.

This is where you demonstrate product thinking.

---

## Phase 8 — Sorting, pagination and edge cases

### Implementation prompt

> Add pagination with ten companies per page, total result count and sorting by relevance, alphabetical order and incorporation date.
>
> Reset pagination when the query, filters or sorting changes.
>
> Handle empty input, whitespace, punctuation, extremely long queries and zero-result situations gracefully.
>
> Test that a user on a later page can search for a single company without receiving an incorrect empty result.

### Important manual test

1. Open page 20.
2. Search for a valid company number.
3. Check whether the correct result appears.
4. Clear the search.
5. Verify that browsing still works.

This is a realistic situation where AI-generated implementations sometimes introduce bugs.

---

# 6. How to handle AI mistakes strategically

FileSure specifically wants you to show a real example of something AI got wrong.

We must genuinely investigate problems when they occur.

Suppose the search engine returns irrelevant companies for a misspelled query.

### Weak prompt

> Search is not working properly. Fix it.

### Strong prompt

> I searched for Chandkia Textiles. I expected the five Chandika Textiles companies to appear as the most relevant results, but I observed unrelated companies appearing above them.
>
> Reproduce this behaviour. Investigate whether the problem originates in normalisation, fuzzy matching or ranking.
>
> Explain the root cause using the actual search results before modifying the code.

Once the cause is identified:

> Create a regression test that reproduces this failure. Run it before making changes and show that it fails. Implement the smallest appropriate correction and rerun all existing tests to confirm that earlier functionality still works.

Use this example only if you actually observe that behaviour.

### Write genuine mistakes in your notebook

| Field | What you should record |
|---|---|
| Problem | What went wrong? |
| Input | What did you enter? |
| Expected output | What should have happened? |
| Actual output | What actually happened? |
| Root cause | Why did it happen? |
| Correction | What changed? |
| Verification | How did you confirm the fix? |

Never manufacture mistakes just to satisfy the evaluation criteria. Genuine development problems provide much better interview material.

---

# 7. The most useful prompts you can use throughout development

Keep these readily available.

### When you don't understand something

> Explain this concept as if I am learning it for the first time. Use one real company from our dataset and walk me through the input, processing and output.

### When AI recommends a technology

> Why are you recommending this technology for our particular requirements? What are two reasonable alternatives, and what disadvantages does your recommendation have?

### When AI generates too much code

> Review the implementation for unnecessary complexity. Which parts are essential for the assignment, and which parts could be simplified or removed without affecting functionality?

### When a feature is completed

> Give me five manual test cases for this feature, including normal behaviour, invalid input and an edge case. Let me predict the expected results before showing me your answers.

### When you want to verify the implementation

> Independently calculate the expected results directly from the original CSV without using our implemented search function. Compare those results with the application output and report discrepancies.

### When you want to prepare for the interview

> Act as my technical interviewer. Ask me one question about the feature we just implemented. Wait for my answer. Challenge any incorrect assumptions and explain what I missed before asking the next question.

### When you want to check your own understanding

> I will explain how this feature works in my own words. Listen to my explanation, identify misunderstandings and correct me. Do not give me the explanation beforehand.

That last prompt will be particularly valuable for you.

---

# 8. How to maintain your handwritten notebook

I recommend dividing your notebook into six sections.

| Section | What to write |
|---|---|
| 1. Requirements | Problem, users and mandatory features |
| 2. Architecture | Technologies, folder structure and data flow |
| 3. Features | How each feature works |
| 4. Decisions | Alternatives, chosen approach and limitations |
| 5. Bugs | Actual AI mistakes and corrections |
| 6. Interview | Questions and your own explanations |

For every feature, use this simple template.

```text
FEATURE NAME:

1. What problem does it solve?

2. How does it work?

3. Which files are involved?

4. Why did we choose this approach?

5. What alternatives did we consider?

6. What could go wrong?

7. How did I test it?

8. What did AI get wrong, if anything?

9. How would I modify this feature?

10. What might the interviewer ask?
```

You don't need to copy pages of AI-generated explanations. Write short points in your own language.

---

# 9. How we will prepare for the live coding interview

FileSure has said that you will be allowed to use AI during the live interview.

Suppose they ask:

**"Can you add a filter that displays companies incorporated after 2010?"**

You should follow this process.

### Step 1 — Clarify the requirement

Determine whether companies incorporated during 2010 should also be included.

### Step 2 — Identify the affected components

- Filter interface.
- Filter logic.
- Existing incorporation date.
- Result count.
- Pagination.
- Clear filters functionality.

### Step 3 — Prompt AI

> Add an incorporation-year filter to our existing company search application.
>
> The customer should be able to display companies incorporated strictly after a selected year.
>
> Use the existing incorporated field. Ensure that the new filter works together with state, status and search queries.
>
> Follow our existing architecture and visual design. Reset pagination whenever the filter changes and include it in the clear filters action.
>
> Add tests for companies incorporated before, during and after the selected year.
>
> Avoid modifying unrelated functionality.

### Step 4 — Verify the result

Test companies incorporated in 2009, 2010 and 2011.

Check whether the previous filters still work.

### Step 5 — Explain your decision

Explain the requirement, which component changed, how the filtering condition works and how you verified it.

We should practise several such modifications before your interview.

Potential practice tasks include:

- Add a paid-up capital range filter.
- Add an exact-match-only toggle.
- Add a filter for companies with previous names.
- Add sorting by paid-up capital.
- Hide inactive companies.
- Add a reset-all button.
- Change the number of results per page.

---

# 10. How to preserve your AI conversations

**Please take this seriously from the beginning.**

FileSure explicitly requires your full, unedited AI conversations.

I recommend maintaining a consistent project conversation and checking early that your AI tool supports complete conversation export.

Your repository will eventually contain something similar to:

```text
filesure-company-search/
│
├── ai-chats/
│   ├── 01-requirements-and-planning.md
│   ├── 02-development.md
│   ├── 03-testing.md
│   └── 04-deployment.md
│
├── public/
├── src/
├── tests/
└── README.md
```

The actual files must correspond to your actual conversations.

- Preserve this conversation too.
- Export the original chat history.
- Include your own prompts in full.
- Provide share links where required.
- Keep credentials and sensitive information out of project conversations.
- Never reconstruct or rewrite the conversations for submission.

The prompting playbook I created is your personal learning resource. It cannot substitute for actual chat exports.

---

# 11. How I will work with you from now onwards

For this project, I recommend that we follow a consistent teaching and development process.

Whenever we implement a feature, I will cover:

1. **Concept** — what we are building.
2. **Reasoning** — why we need it.
3. **Alternatives** — other reasonable approaches.
4. **Implementation** — writing the actual code.
5. **Explanation** — what each important file does.
6. **Verification** — automated tests and actual results.
7. **Your testing** — what you should try manually.
8. **Handwritten notes** — key concepts worth remembering.
9. **Interview practice** — a counterquestion for you to answer.

We'll complete one feature at a time. You will have opportunities to question my decisions, test the application and explain your understanding before we proceed.

# 12. Your current progress

| Stage | Status |
|---|---|
| Understand FileSure's expectations | ✅ Completed |
| Analyse all 600 companies | ✅ Completed |
| Identify dataset challenges | ✅ Completed |
| Finalise UI/UX direction | ✅ Completed |
| Plan AI prompting strategy | ✅ Completed |
| Prepare handwritten worksheets | ✅ Completed |
| Understand project architecture | 🟡 Next |
| Set up application | Pending |
| Implement features | Pending |
| Testing and debugging | Pending |
| Deployment | Pending |
| Interview preparation | Pending |

**My advice is to start with a short architecture lesson before writing production code.** I'll explain React, TypeScript, Vite, CSV parsing, components, functions and how they connect using our own project as the example.

You don't need to complete a separate web development course before starting this assignment. We can learn the relevant concepts as we build each feature.

No production application code has been written yet.

---

## 5 · User · 2026-12-31 10:29:24 UTC

I think there might be a case where the recruiter may be interested in looking at the prompts which I've given to build this project. So if I paste your prompts which you have given me, it might create a problem, you know, because I have made an AI to build the prompts. So is it a fair thing or a bad thing? I don't know if it's correct. If it's correct, then I will go with your prompts. If not, then I would first try to understand the project, then once I have understood what we are actually building, then I can give prompts by myself

---

## 6 · Codex · 2026-12-31 10:29:53 UTC

Honestly, Ranbeer, **I recommend your second approach. Understand the project first, then write your own prompts.**

Your concern is valid, especially considering how FileSure evaluates candidates.

## 1. Is using AI-generated prompts wrong?

No. FileSure explicitly encourages AI usage, and their instructions don't prohibit using AI to learn how to prompt.

However, there is an important distinction.

| Approach | My recommendation |
|---|---|
| Using AI to understand technical concepts | ✅ Excellent |
| Using AI to explore different solutions | ✅ Excellent |
| Using AI to learn effective prompting | ✅ Excellent |
| Asking AI to critique your own prompt | ✅ Good |
| Copy-pasting an entire AI-generated development strategy without understanding it | ⚠️ Avoid |
| Submitting edited or fabricated conversations | ❌ Explicitly against their instructions |

They explicitly prohibit AI-written video scripts and reconstructed chat histories. They haven't explicitly prohibited AI-assisted prompt preparation.

Nevertheless, **permission to do something doesn't necessarily make it the strongest selection strategy.**

## 2. Think from the recruiter's perspective

Imagine you are evaluating two candidates.

### Candidate A

- Asks AI to generate every development prompt.
- Copies those prompts into another AI tool.
- Generates a working application.
- Accepts most technical recommendations without questioning them.
- Struggles to explain architectural decisions.

### Candidate B

- Asks AI to explain unfamiliar concepts.
- Understands the problem.
- Makes decisions based on the dataset.
- Writes prompts in their own language.
- Questions AI recommendations.
- Tests the application and identifies mistakes.
- Explains why certain decisions were made.

Even if both applications look identical, I would expect Candidate B to be stronger under FileSure's evaluation criteria.

## 3. Your prompts don't need to sound professional

This is something I particularly want you to understand.

You don't need complicated technical vocabulary or perfectly structured English to demonstrate good AI steering.

For instance, when you earlier asked me:

> Here is the CSV file. Analyse all 600 companies and explain to me what challenges we might face and how we should approach this project before we start coding.

That was already a good prompt.

Why?

- You provided relevant data.
- You requested analysis before implementation.
- You wanted to understand potential problems.
- You established a clear boundary before coding.
- You demonstrated independent judgement.

Even your current question about the ethics of AI-generated prompts demonstrates that you're questioning the development process.

**Good prompting is primarily about clear thinking. Perfect English is unnecessary.**

## 4. Let's change our strategy

Instead of me giving you ready-made prompts to paste, I suggest that I become your **technical mentor, development assistant and interviewer** throughout this project.

We will follow this process for every feature.

```text
       I teach you the concept
                  ↓
       You understand the problem
                  ↓
       You make handwritten notes
                  ↓
       You decide what to build
                  ↓
       You write your own prompt
                  ↓
       I implement the feature
                  ↓
       You test and question the result
                  ↓
       I ask you interview questions
                  ↓
       We move to the next feature
```

If your prompt is unclear, I'll explain what information is missing and give you an opportunity to improve it yourself.

I won't automatically rewrite every prompt into a polished engineering instruction.

## 5. A simple framework for writing your own prompts

Whenever you want AI to build a feature, think about these five questions.

| Question | What to consider |
|---|---|
| **What?** | What feature do I want? |
| **Why?** | What customer problem does it solve? |
| **How?** | How should it behave? |
| **What could go wrong?** | What unusual situations should it handle? |
| **How will I verify it?** | What results do I expect? |

You don't even need to answer all five questions in every prompt. Use them as a mental checklist.

Write naturally, just as you've been communicating with me throughout this conversation.

## 6. What about the prompts I already generated for you?

Keep them as educational reference material.

You don't need to hide our previous conversations or start a fresh chat to conceal the planning process.

Your genuine development journey can include:

- Initially having limited technical knowledge.
- Asking AI for guidance.
- Learning how to approach development.
- Questioning whether blindly copying prompts is appropriate.
- Developing your own understanding.
- Gradually becoming more independent.

That is an honest account of learning to work with AI.

## 7. Our revised learning roadmap

Before we start coding, I'll teach you the following concepts specifically in the context of our FileSure project.

| Lesson | Topic |
|---|---|
| 1 | How a website actually works |
| 2 | Frontend, backend and databases |
| 3 | HTML, CSS, JavaScript and TypeScript |
| 4 | React, components, props and state |
| 5 | Vite, Node.js, npm and dependencies |
| 6 | How CSV data becomes searchable information |
| 7 | Search algorithms, fuzzy matching and ranking |
| 8 | Project architecture and folder structure |
| 9 | Testing, debugging and error handling |
| 10 | Git, GitHub and deployment |

We will learn only the concepts relevant to this assignment, introducing more detail as we implement each feature.

After each lesson, I'll ask you a few counterquestions. You can answer in your own words, and I'll correct any misunderstandings.

---

**My final recommendation is that you use AI as heavily as you want for implementation while retaining ownership of the thinking and decisions.**

You don't have to pretend that you know how to write every line of code. You should be able to explain what you asked AI to build, why you asked for it, what it produced, what it got wrong and how you verified the result.

That is the skill FileSure appears to be looking for.

From now on, I'll guide you through the concepts and let you formulate your own development prompts.

---

## 7 · User · 2026-12-31 10:35:21 UTC

Here we are not only building the project, I think we are also learning from it that how prompt engineer actually build their projects. I also want to learn from you about that, how step-by-step decision is taken, right? So I want to ultimately become a prompt engineer here also. And I want those strategies even when you don't know the concepts, how you implement that in the project. I want to know from you. So act as my internship today's mentor having decades of experience in developing the AI projects. I want you to act like that. And now, before we actually start building the project and giving the very first prompt to the AI, to the Codex, I want you to explain me like a 10-year-old boy. You are explaining me and thinking of me as a 10-year-old boy. Explain me what we are actually building. What is our scope? What is our goal? Everything related to it. Let's first understand this project

---

## 8 · Codex · 2026-12-31 10:37:07 UTC

Alright, Ranbeer. From today onwards, let's treat this as a **mini internship in AI-assisted software engineering**, with the FileSure assignment being our first real-world project.

We have two goals here.

1. **Short-term goal:** Build an excellent project and maximise your chances of getting selected for the FileSure internship.
2. **Long-term goal:** Develop the ability to independently build software using AI, even when you're initially unfamiliar with the technology involved.

I will approach this like an experienced engineering mentor. I'll explain why decisions are made, what alternatives exist, what mistakes beginners commonly make and how an engineer thinks before instructing AI.

I will also challenge your decisions when necessary. I won't agree with everything you say simply because you suggested it.

You can ask me even the most basic questions without hesitation.

**Today, we are not writing a single line of production code. We are learning how to think before building.**

---

# DAY 1 — Understanding the project

## Lesson 1 — What are we actually building?

Imagine you are a 10-year-old boy studying in a school.

Your school has 600 students.

Your principal gives you a notebook containing information about all 600 students.

| Roll number | Student name | Previous name | Class | Status |
|---|---|---|---|---|
| 101 | Rahul Sharma | — | 5A | Studying |
| 102 | Rohan Kumar | — | 6B | Studying |
| 103 | Rahul Sharma | — | 7C | Left school |
| 104 | Ankit Singh | Ankit Kumar | 5B | Studying |
| 105 | Rahul Sharma | — | 5A | Studying |

Now your principal asks you:

> Ranbeer, find Rahul Sharma's information.

You open the notebook and start searching.

You find three students called Rahul Sharma.

Now you have a problem.

**Which Rahul Sharma is the principal looking for?**

You ask the principal which class the student belongs to.

The principal says 5A.

But there are still two Rahul Sharmas in class 5A.

Now you need more information, such as their roll numbers.

Imagine doing this hundreds of times every day.

Wouldn't it be easier if you had a website where you could type a student's name and instantly find all matching students?

That's exactly what we are building.

Except instead of students, we have companies.

### Translating the school example into our project

| School example | FileSure project |
|---|---|
| School | Company records system |
| 600 students | 600 companies |
| Student name | Company name |
| Previous student name | Previous company name |
| Roll number | Company identification number |
| Class | State |
| Student status | Company status |
| Admission date | Incorporation date |
| School notebook | CSV dataset |
| Finding a student | Searching for a company |
| Principal | Customer |

That is the fundamental idea behind our entire project.

---

# Lesson 2 — What does FileSure actually do?

Before building a product for a company, a good engineer tries to understand the company's business.

Imagine that you own a T-shirt manufacturing business.

Someone approaches you and says:

> Hello Ranbeer, I want to purchase ₹10 lakh worth of T-shirts from you. Deliver them today, and I'll pay you after 60 days.

Would you immediately agree?

Probably not.

You would want to know:

- Is this company genuine?
- When was it established?
- Is it still operating?
- Who owns it?
- What is its financial condition?
- Does it have outstanding loans?
- Has it paid its previous suppliers?

In India, companies submit various official records to the government.

FileSure's business, according to its internship material, involves making that company information easier to access and understand.

But before a customer can investigate a company, what is the very first thing they need to do?

**Find the correct company.**

That is where our project comes into the picture.

```text
             Customer visits FileSure
                        │
                        ▼
             Searches for a company
             ┌─────────────────────┐
             │    OUR PROJECT      │
             └─────────────────────┘
                        │
                        ▼
             Finds the right company
                        │
                        ▼
             Examines company records
                        │
                        ▼
             Makes a business decision
```

We are building one important part of a much larger product.

---

# Lesson 3 — What exactly is our problem statement?

A problem statement is a clear description of the problem we are trying to solve.

Before starting any software project, you should be able to explain its problem statement in one or two sentences.

### Our problem statement

> People often don't remember the exact registered name or identification number of a company. They may make spelling mistakes, remember a previous name or encounter multiple companies with similar names. We need to build a search application that helps them identify the correct company quickly and accurately.

That's our problem.

Everything we build should contribute towards solving it.

### 📝 Write this in your notebook

**Project name:** FileSure Company Search

**Problem:** Customers struggle to find the correct company because of spelling mistakes, historical names and similar registered names.

**Solution:** Build a responsive search application that supports intelligent matching, filtering and clear identification of companies.

**Target users:** Chartered accountants, lawyers, business owners and other professionals.

**Dataset:** 600 fictional Indian companies.

---

# Lesson 4 — What information do we have?

FileSure has provided us with a CSV file.

## What is a CSV file?

Think of an Excel sheet.

It contains rows and columns.

A CSV file is a simple text-based way of storing that information, where values are separated by commas.

CSV stands for **Comma-Separated Values**.

For example:

```text
Roll Number,Name,Class
101,Rahul,5A
102,Rohan,6B
103,Ankit,7C
```

A computer can read this information and organise it into individual records.

Our CSV contains seven columns.

Let's understand each of them using one actual company from our dataset.

## Example company

| Field | Actual value |
|---|---|
| Company number | U16488TG1997PTC100685 |
| Name | Manthan Logistics Private Limited |
| Old name | Harbourly Electricals Private Limited |
| State | Telangana |
| Incorporated | 23 October 1997 |
| Status | Active |
| Paid-up capital | ₹4,29,00,000 |

Now let me explain what each field means.

### 1. Company number

Think of it as a company's roll number.

Two students can have the same name, but their unique roll numbers distinguish them.

Similarly, two companies in our dataset can have identical names, but their company numbers are different.

This is called a **unique identifier**.

This is an extremely important programming concept.

### 2. Name

The company's current registered name.

Example:

`Manthan Logistics Private Limited`

This is what most customers will search for.

### 3. Old name

A company might change its name over time.

Imagine a shop originally called:

`Ranbeer Electronics`

Later, the owner changes its name to:

`Ranbeer Technologies`

An old customer might still remember the previous name.

Our search engine should help that customer find the renamed company.

### 4. State

The state associated with the company's registration.

Examples include Karnataka, Maharashtra, Telangana and Gujarat.

Customers can use this information to narrow their search.

### 5. Incorporated

This tells us when the company was officially formed.

Think of it as the company's birthday.

### 6. Status

This describes the company's recorded status.

Our dataset contains four statuses.

| Status | Simple explanation |
|---|---|
| 🟢 Active | Registered as active |
| 🔴 Strike Off | Removed from the register of companies |
| 🔵 Amalgamated | Merged with another company |
| 🟠 Under Liquidation | Undergoing a winding-up process |

We will display the supplied status without making additional claims about the company's financial health.

### 7. Paid-up capital

In simple terms, this represents the amount paid by shareholders towards the company's issued share capital.

It is different from revenue, profit or the company's bank balance.

For our project, we simply need to display the provided amount in an understandable format.

For example:

```text
42900000  →  ₹4.29 Cr
```

---

# Lesson 5 — Why is this project challenging?

You might be wondering why FileSure is giving us such a simple project.

After all, can't we just create a search bar and search for names?

Let's investigate.

## Situation 1 — The customer makes a spelling mistake

Actual company:

**Chandika Textiles Private Limited**

Customer types:

`Chandkia Textiles`

Notice that two letters have been swapped.

A basic search might say:

> No companies found.

But a human being can understand what the customer probably meant.

We want our software to demonstrate similar flexibility.

This concept is called **fuzzy searching**.

We will learn exactly how it works when we reach that feature.

---

## Situation 2 — Multiple companies have the same name

Here are three actual companies from our dataset.

| Company name | State | Year |
|---|---|---:|
| Chandika Textiles Private Limited | Karnataka | 2018 |
| Chandika Textiles Private Limited | West Bengal | 1998 |
| Chandika Textiles Private Limited | Uttar Pradesh | 2023 |

If a customer searches for this name, which company should we display?

All three.

We don't have enough information to decide which company the customer wants.

Our responsibility is to provide the information necessary for the customer to decide.

This introduces an important engineering principle.

**When information is ambiguous, software should make the ambiguity clear.**

---

## Situation 3 — Even the state and status are identical

Look at these actual companies.

| Detail | Company A | Company B |
|---|---|---|
| Name | Manthan Logistics Private Limited | Manthan Logistics Private Limited |
| State | Telangana | Telangana |
| Status | Active | Active |
| Incorporated | 1997 | 2000 |
| Capital | ₹4.29 Cr | ₹3.28 Cr |

If we display only the company name, state and status, the customer cannot distinguish them.

This is why we decided to display incorporation dates, company numbers and paid-up capital.

Notice how we made that decision.

```text
We examined the data
          ↓
We discovered a problem
          ↓
We understood its impact
          ↓
We identified a solution
          ↓
We decided what feature to build
```

**This is how an engineer makes decisions.**

---

## Situation 4 — The customer remembers an old name

Customer searches for:

`Everline Foods`

Our system returns:

`Quillon Agro India Private Limited`

The customer might wonder why a completely different company appeared.

Therefore, we should explain the connection.

> **Quillon Agro India Private Limited**
>
> Matched former name — Everline Foods Pvt Ltd

This is an example of designing a trustworthy user experience.

---

## Situation 5 — The customer enters meaningless information

Customer types:

`asdfghjkl123456`

What should happen?

- The website should not crash.
- It should not display random unrelated companies.
- It should explain that no relevant company was found.
- It should suggest what the customer can try next.

This is known as **edge-case handling**.

An edge case is an unusual situation that your software should still handle properly.

---

# Lesson 6 — What is the scope of our project?

This is a very important concept for your career.

## What does scope mean?

Imagine your father asks you to build a small bicycle.

You decide to add:

- An engine.
- Air conditioning.
- Four wheels.
- A music system.
- Automatic doors.

Eventually, you have spent weeks building a car, even though he only needed a bicycle.

This happens frequently in software development.

AI makes it particularly easy to generate unnecessary features.

**Scope defines what we are responsible for building and where our work ends.**

## Our project scope

### 🟢 Must-have features

These are directly connected to FileSure's requirements.

| Feature | Purpose |
|---|---|
| Load 600 companies | Make the provided data available |
| Company name search | Find companies by registered name |
| Previous name search | Find renamed companies |
| Company number search | Identify a specific company |
| Typo tolerance | Handle spelling mistakes |
| State filter | Narrow results by state |
| Status filter | Narrow results by company status |
| Company information | Distinguish similar companies |
| No-results handling | Help customers recover |
| Responsive design | Support phones and laptops |
| Deployment | Make the application publicly accessible |

### 🟡 Should-have features

These improve the product if the mandatory features are working correctly.

- Intelligent ranking.
- Search result highlighting.
- Copy company number.
- Sorting.
- Pagination.
- Previous-name match explanations.
- Automated testing.
- Keyboard accessibility.

### 🔴 Outside our current scope

We are not planning to build:

- Login and registration.
- Admin dashboard.
- Payment system.
- AI chatbot.
- Financial risk prediction.
- Company document downloading.
- Real government database integration.
- Company management system.
- Machine learning model training.

These might be useful in other applications, but they don't solve the immediate assignment.

### 📝 Notebook concept — MVP

**MVP stands for Minimum Viable Product.**

It is the smallest working version of a product that successfully solves its intended problem.

Our first development objective is to build a reliable MVP. We will improve it after verifying the essential functionality.

---

# Lesson 7 — What happens behind the website?

Let's imagine you visit a restaurant.

You order a masala dosa.

What happens?

1. You look at the menu.
2. You tell the waiter what you want.
3. The waiter communicates your order.
4. The kitchen processes your order.
5. The waiter brings your food.

A software application has a somewhat similar flow.

| Restaurant | Our application |
|---|---|
| Menu | User interface |
| Customer's order | Search query |
| Ingredients | Company dataset |
| Kitchen | Search logic |
| Preparing food | Processing information |
| Serving food | Displaying results |

Now imagine the customer searches for `Manthan Logistics`.

```text
┌───────────────────────────────────────────┐
│            USER INTERFACE                 │
│                                           │
│    🔍  Manthan Logistics                  │
└─────────────────────┬─────────────────────┘
                      │
                      ▼
             Understand the input
                      │
                      ▼
             Search 600 companies
                      │
                      ▼
             Find matching records
                      │
                      ▼
              Apply user's filters
                      │
                      ▼
             Arrange the results
                      │
                      ▼
┌───────────────────────────────────────────┐
│              SEARCH RESULTS               │
│                                           │
│   Manthan Logistics Private Limited       │
│   Telangana · Active · 1997               │
│                                           │
│   Manthan Logistics Private Limited       │
│   Telangana · Active · 2000               │
└───────────────────────────────────────────┘
```

In this example, Telangana and Active filters are selected.

Every feature we build will belong to one of these stages.

---

# Lesson 8 — Does our application actually need artificial intelligence?

This is an interesting question.

There are two different ways AI can be involved in a software project.

| AI-assisted development | AI-powered application |
|---|---|
| AI helps developers build software | AI operates inside the finished software |
| Codex writes code | A language model answers customers |
| ChatGPT explains concepts | A model generates recommendations |
| AI investigates bugs | AI processes customer requests |
| AI generates tests | The application calls an AI API |

Our project primarily belongs to the first category.

We will use AI extensively to build the application.

However, a customer searching for a company doesn't need to send every query to an AI model.

Conventional search algorithms can handle this dataset.

### Why is this a good decision?

- No AI API costs.
- No dependency on an AI service for searching.
- Predictable search behaviour.
- Easier testing.
- Easier debugging.
- No risk of a language model inventing company records.

An AI engineer should also know when conventional software is sufficient.

---

# Lesson 9 — How does a skilled AI-assisted engineer think?

This is where your second learning objective begins.

You told me that you ultimately want to become a prompt engineer.

One important thing to understand is that professional prompt engineering involves much more than knowing how to word a request.

You need to develop these seven skills.

| Skill | Meaning |
|---|---|
| Problem understanding | Understanding what actually needs solving |
| Context gathering | Collecting relevant information |
| Decomposition | Breaking large problems into smaller tasks |
| Decision-making | Choosing between possible solutions |
| Prompt construction | Communicating requirements clearly |
| Evaluation | Checking whether AI produced correct results |
| Iteration | Improving the solution based on evidence |

Let's take an example.

Suppose you don't know what fuzzy search is.

A beginner might think:

> I don't know fuzzy search, so I cannot build it.

An experienced AI-assisted engineer thinks:

> I understand the customer's problem. I need to discover which technical concepts solve it, compare the available solutions and verify whether they work.

You don't have to know the technical name of a solution before describing the problem.

You simply need to recognise what should happen.

## The strategy to use when you know nothing about a technology

### Stage 1 — Describe the problem using ordinary language

For example, you know that when someone misspells a company's name, the website should still find relevant companies.

You already understand the requirement.

### Stage 2 — Discover the relevant concept

Ask AI what this kind of problem is called and how software engineers usually solve it.

You discover fuzzy searching.

### Stage 3 — Learn the concept

Understand it using a small example.

```text
Correct word:  APPLE
Typed word:    APLE
```

One letter is missing.

A search algorithm can measure how similar these words are.

### Stage 4 — Explore alternatives

Discover different approaches.

- Edit-distance algorithms.
- Fuzzy search libraries.
- Prefix matching.
- Other approximate matching techniques.

### Stage 5 — Evaluate against your requirements

Consider:

- Do we have 600 records or six million?
- How accurate does the search need to be?
- How much development time do we have?
- How easily can we test the solution?
- Can we understand and modify it later?

### Stage 6 — Make a decision

Choose a suitable approach based on the evidence.

### Stage 7 — Implement and verify

Let AI assist with implementation, then evaluate the output against your expectations.

This process works even when you begin with very little technical knowledge.

### 📝 Write this in your notebook

> Whenever I encounter an unfamiliar technical problem, I will first understand the expected behaviour, discover the relevant concepts, explore alternatives, evaluate trade-offs, select an approach, implement it and verify the result.

This is a transferable skill. You can use it for web development, mobile applications, automation, machine learning and many other engineering projects.

---

# Lesson 10 — How do we know whether our project is successful?

A professional engineer defines success before beginning implementation.

These conditions are called **acceptance criteria**.

They describe what must be true before we consider a feature complete.

Here are some acceptance criteria for our application using the actual dataset.

| Test | Expected outcome |
|---|---|
| Open the website | All 600 companies are available |
| Search `Manthan Logistics` | Seven matching current-name records |
| Select Karnataka | 62 companies |
| Select Karnataka and Active | 35 companies |
| Search `Chandkia Textiles` | Relevant Chandika Textiles companies |
| Search `Everline Foods` | Quillon Agro India Private Limited |
| Enter a valid complete CIN | One exact company |
| Enter an incorrect CIN | No false exact match |
| Enter meaningless text | Helpful no-results experience |
| Open on a phone | Readable and usable interface |
| Open deployed link while signed out | Website loads successfully |

These are our starting expectations. We will establish further tests as we develop each feature.

---

# Lesson 11 — What will our engineering journey look like?

This is our learning and development roadmap.

```text
PHASE 1 — UNDERSTAND
│
├── Understand the business
├── Understand the problem
├── Understand the dataset
└── Define project scope
          ↓
PHASE 2 — LEARN THE ARCHITECTURE
│
├── Frontend and backend
├── Databases
├── HTML, CSS and JavaScript
├── React and TypeScript
└── Project structure
          ↓
PHASE 3 — BUILD THE FOUNDATION
│
├── Set up the project
├── Load the CSV
└── Validate company records
          ↓
PHASE 4 — BUILD THE SEARCH ENGINE
│
├── Company number search
├── Current name search
├── Previous name search
├── Fuzzy matching
└── Search ranking
          ↓
PHASE 5 — BUILD THE CUSTOMER EXPERIENCE
│
├── Filters
├── Company cards
├── Sorting and pagination
├── Mobile responsiveness
└── Error handling
          ↓
PHASE 6 — VERIFY
│
├── Manual testing
├── Automated testing
├── Find and fix genuine bugs
└── Review the complete application
          ↓
PHASE 7 — RELEASE
│
├── GitHub repository
├── Documentation
├── Deployment
├── Original AI chat exports
└── Demonstration video
          ↓
PHASE 8 — INTERVIEW PREPARATION
│
├── Technical counterquestions
├── Architecture explanation
├── Live feature modifications
└── Mock interview
```

Throughout these phases, you will be responsible for formulating your own development prompts.

I will teach you the concepts necessary to formulate them.

---

# Your first handwritten notes

I want you to dedicate the first page of your notebook to this.

## FILESURE — COMPANY SEARCH

**1. What are we building?**

A web application that helps customers find the correct company from a dataset of 600 companies.

**2. Who are our users?**

Chartered accountants, lawyers, business owners and other professionals.

**3. What is the main problem?**

Customers may enter incomplete, incorrect or historical company information.

**4. What is our solution?**

An intelligent search engine supporting approximate matches, previous names, company numbers and filters.

**5. What makes the dataset challenging?**

- 600 company records.
- 424 distinct current company names.
- 308 companies sharing identical names.
- 90 companies with previous names.
- Eight pairs sharing the same name, state and status.
- Ten states.
- Four company statuses.

**6. What is our unique identifier?**

Company number, also referred to as CIN in our application.

**7. What are our engineering priorities?**

Accuracy, clarity, simplicity, reliability and usability.

**8. What is my responsibility?**

Understand the problem, make decisions, direct AI, verify results, correct mistakes and explain the system.

---

# Your first mentor assessment

Now I want to check whether you have actually understood the project.

Imagine you are sitting across from the FileSure founder, and he asks you the following questions.

### Question 1

In your own words, what are we building, who is going to use it and what problem are we solving?

### Question 2

If two companies have exactly the same name, state and status, how will you help the customer distinguish between them?

### Question 3

If a customer searches for a company's previous name and we display its current name, how will the customer understand why that company appeared?

### Question 4

Since this is an AI Builder Internship, why are we considering building a search engine without integrating ChatGPT or another AI model into the finished website?

### Question 5

Suppose you are given a completely unfamiliar feature tomorrow. You don't know its technical name or how to implement it. How would you use AI to approach that problem?

---

**Answer these five questions in your own words.** You can use simple English, casual English or even Hinglish if that helps you express your understanding.

Don't worry about sounding professional. Don't look for perfect answers. I want to understand your current thinking.

I will review your answers as your mentor, identify any gaps, ask counterquestions where necessary and then teach you our next topic.

**Next class — How websites actually work, including frontend, backend, databases and how to decide which technologies a project needs.**

---

## 9 · User · 2026-12-31 14:52:56 UTC

Our first target is to build later we can continue with hr Qs or the tech relatedQs

---

## 10 · Codex progress · 2026-12-31 14:53:05 UTC

We’ll save the interview questions for later. I’ll start with a working page that loads the CSV, checks all 600 records and lets you find a company by its exact CIN. I’ll stop at that first feature so you can try it and direct the next one.

---

## 11 · Codex progress · 2026-12-31 14:54:37 UTC

I’ve created a separate `filesure-search` folder so your study notes stay outside the app. The page will read the original CSV and check for missing or repeated CINs while keeping companies that share a name.

---

## 12 · Codex progress · 2026-12-31 14:55:57 UTC

All six automated tests passed. They checked every CIN in the dataset, including lowercase input and extra spaces. They also confirmed that changing the last digit of the sample CIN gives no exact match. I’ll connect that lookup to the page and check it on desktop and phone widths.

---

## 13 · Codex progress · 2026-12-31 14:58:52 UTC

The production build passed. The first local server timed out when I tried to open it, so I started a second one on port 5174. I’ll verify that link and test the page’s error recovery before handing it over.

---

## 14 · Codex · 2026-12-31 14:59:38 UTC

Agreed. From now on, **building the project is our first priority.** We'll leave HR questions, technical interviews and mock interviews for later.

## Step 1 — Project foundation completed ✅

I've created the actual React and TypeScript application, following our previously agreed design.

**[Open your working website](http://127.0.0.1:5174/)**

### Desktop preview

FileSure desktop application (`desktop-check.png`)

### Current development progress

| Feature | Status |
|---|---|
| React and TypeScript setup | ✅ Completed |
| Load all 600 companies | ✅ Completed |
| CSV validation | ✅ Completed |
| Exact company number search | ✅ Completed |
| Company information cards | ✅ Completed |
| Pagination | ✅ Completed |
| Responsive layout | ✅ Completed |
| Company name search | ⏳ Next |
| Previous-name search | Pending |
| Fuzzy search | Pending |
| State and status filters | Pending |
| Deployment | Pending |

All six automated tests passed, including lookup verification for every company number. The website is currently running locally.

## What you should do now

Open the website and try these two company numbers.

- `U16488TG1997PTC100685`
- `U98736TG2000PTC157129`

Both companies have identical names, states and statuses, but different company numbers and incorporation dates.

Observe how the application distinguishes them.

**Our next feature is company name search.**

As we agreed earlier, I'll let you write your own prompt for implementing that feature. You can describe your requirements naturally, and I'll implement them, explain the important decisions and help you test the results.

No interview questions for now. We'll focus on building.

---

## 15 · User · 2026-12-31 15:05:29 UTC

Now let's implement company name search. Users should be able to search using full or partial names, irrespective of capitalisation and extra spaces. If multiple companies have the same name, show all of them. Explain how you implement it.

---

## 16 · Codex progress · 2026-12-31 15:05:33 UTC

I’ll add current-name search alongside the existing CIN lookup, then check that full and partial searches keep every company with a matching name.

---

## 17 · Codex progress · 2026-12-31 15:06:48 UTC

Name search now checks the entire directory before splitting results into pages. That keeps every matching company visible, even when a broad search like `Textiles` returns more than ten. I’ll verify the counts and page controls in the browser.

---

## 18 · Codex · 2026-12-31 15:08:09 UTC

## ✅ Feature 2 — Company name search implemented

**[Open your updated website](http://127.0.0.1:5174/)**

You can now search using full names, partial names or company numbers through the same search bar.

### 1. Test it yourself

I've verified these searches in the browser using our actual dataset.

| Search input | Results |
|---|---:|
| `Chandika Textiles` | 5 |
| `CHANDIKA TEXTILES` | 5 |
| `Chandika    Textiles` | 5 |
| `Chandika Textiles Private Limited` | 3 |
| `Manthan Logistics` | 7 |
| `Manthan Logistics Private Limited` | 5 |
| `Textiles` | 60 |
| `zzzzzzz` | 0 |
| Empty search | 600 |

---

## 2. How I implemented it

Imagine you're searching through a notebook containing 600 companies.

You receive this input:

```text
"  CHANDIKA     Textiles  "
```

The computer initially considers uppercase letters, lowercase letters and extra spaces different. We need to standardise them before comparing names.

### Step A — Text normalisation

I created this function.

```typescript
function normaliseName(value: string) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase()
}
```

Let's understand each operation.

| Operation | Purpose |
|---|---|
| `trim()` | Removes spaces at the beginning and end |
| `replace(/\s+/g, ' ')` | Converts multiple consecutive spaces into one |
| `toLowerCase()` | Converts everything to lowercase |

The transformation looks like this.

```text
"  CHANDIKA     Textiles  "
              ↓
     Remove outer spaces
              ↓
"CHANDIKA     Textiles"
              ↓
      Remove extra spaces
              ↓
"CHANDIKA Textiles"
              ↓
      Convert to lowercase
              ↓
"chandika textiles"
```

We apply the same process to company names in our dataset during comparison. The original registered names remain unchanged for display.

### Step B — Find matching companies

I implemented two types of matching.

**Exact matching**

```typescript
if (name === term)
```

This checks whether the entire normalised company name matches the search query.

**Partial matching**

```typescript
else if (name.includes(term))
```

This checks whether the company name contains the search text anywhere.

For example:

```text
Company: manthan logistics private limited

"manthan"             ✅ Match
"logistics"           ✅ Match
"manthan log"         ✅ Match
"than logis"          ✅ Match
"krishna"             ❌ No match
```

### Step C — Preserve duplicate company names

This is an important engineering decision.

Our previous CIN search used `find()`, which returns the first matching company. That works because every CIN is unique.

For company names, we need to collect every matching record.

```typescript
const exact: Company[] = []
const partial: Company[] = []

for (const company of companies) {
  const name = normaliseName(company.name)

  if (name === term) exact.push(company)
  else if (name.includes(term)) partial.push(company)
}

return [...exact, ...partial]
```

Think of `exact` and `partial` as two separate baskets.

- The first basket collects exact matches.
- The second basket collects partial matches.
- We combine both baskets, putting exact matches first.

Every matching company retains its unique CIN.

### Step D — Apply pagination

Previously, our application displayed ten companies per page when browsing.

I've updated pagination to work with search results as well.

```text
Search: Textiles
        ↓
Check all 600 companies
        ↓
Find 60 matching companies
        ↓
Divide into groups of 10
        ↓
Display 6 pages
```

Changing the search query automatically returns the user to page one.

---

## 3. Files modified

| File | Responsibility |
|---|---|
| [search.ts](../src/search.ts) | Normalisation, name matching and ranking |
| [main.tsx](../src/main.tsx) | Search input, results, pagination and empty states |
| [companies.test.ts](../src/companies.test.ts) | Automated verification |

## 4. Testing results

I followed a development technique called **Test-Driven Development (TDD)** for this feature.

I wrote six new tests before implementing the functionality, confirmed that they failed, implemented the search and ran them again.

| Verification | Result |
|---|---|
| Existing six tests | ✅ Passed |
| Six new search tests | ✅ Passed |
| All 424 distinct current names checked | ✅ Passed |
| Duplicate company preservation | ✅ Passed |
| Browser interaction testing | ✅ Passed |
| Mobile layout testing | ✅ Passed |
| Production build | ✅ Passed |

**Total automated tests — 12/12 passed.**

## 5. Handwritten notes

Record these concepts briefly.

- **Normalisation:** Standardising text before comparison.
- **Exact matching:** Comparing the complete name.
- **Partial matching:** Checking whether a name contains the input.
- **Ranking:** Displaying exact matches before partial matches.
- **Unique identifier:** Using CIN to distinguish identical companies.
- **Pagination:** Dividing results into smaller pages.
- **TDD:** Writing tests before implementing functionality.

## 6. Current project progress

| Feature | Status |
|---|---|
| CSV loading and validation | ✅ |
| Exact CIN search | ✅ |
| Current company name search | ✅ |
| Case-insensitive searching | ✅ |
| Extra-space handling | ✅ |
| Duplicate name handling | ✅ |
| Pagination | ✅ |
| Previous-name search | ⏳ Next |
| Fuzzy search | Pending |
| State and status filters | Pending |

**Current limitation:** Spelling mistakes, common abbreviations and previous company names are not yet supported. I've deliberately kept them separate so we can implement and verify each feature independently.

Try the updated website yourself before we proceed to previous-name search.

---

## 19 · User · 2026-12-31 15:13:28 UTC

Now let's implement previous company name search. If a user searches for an old name, show the current company name and clearly mention which previous name matched. Prioritise current name matches and explain how you implement it.

---

## 20 · Codex progress · 2026-12-31 15:13:33 UTC

I’ll add previous-name search, label the former name that matched, and test cases where the same name belongs to several companies. I’ll keep exact current names first, followed by exact former names and then partial matches.

---

## 21 · Codex progress · 2026-12-31 15:14:34 UTC

I found a useful overlap in the CSV. `Textiles` appears in 60 current names and six former names, but two companies match both. I’ve added a test for 64 unique results so those two companies won’t appear twice.

---

## 22 · Codex progress · 2026-12-31 15:15:29 UTC

All 90 renamed companies were found by their former names. I also checked that the label disappears when you look up the same company by CIN. On a narrow phone, the last word of the former name wrapped onto its own line, so I’ll adjust that layout.

---

## 23 · Codex · 2026-12-31 15:16:17 UTC

## ✅ Feature 3 — Previous company name search implemented

[Open your updated website](http://127.0.0.1:5174/)

Try searching for **`Everline Foods`**.

Previous company name search result (`old-name-desktop.png`)

The application displays the current registered company name and clearly explains which former name matched.

## 1. How I implemented it

Previously, our search engine checked only the `name` column. Now it checks both `name` and `old_name`.

```typescript
const name = normaliseName(company.name)
const former = normaliseName(company.old_name)
```

Both names undergo the same normalisation process, so capitalisation and extra spaces are ignored.

### Search priority

I divided the results into four groups.

| Priority | Match type |
|---|---|
| 1 | Exact current name |
| 2 | Exact previous name |
| 3 | Partial current name |
| 4 | Partial previous name |

Current names take priority when the match quality is equal. An exact former name also ranks above a partial current name because it is a more precise match.

```typescript
return [
  ...exactCurrent,
  ...exactFormer,
  ...partialCurrent,
  ...partialFormer
]
```

## 2. How does the website know which name matched?

When a previous name matches, I attach an additional piece of information to the search result.

```typescript
{
  ...company,
  matchedFormerName: true
}
```

Think of this as attaching a small sticky note to the company record explaining why we found it.

The interface reads that information and displays **Matched former name**.

The original CSV remains unchanged.

## 3. How duplicate results are prevented

While implementing this feature, I discovered an interesting situation.

Searching for `Textiles` produces:

- 60 current-name matches.
- 6 previous-name matches.
- 2 companies matching both fields.

Therefore, the correct result is **64 unique companies**, not 66.

I used an `if/else if` structure so each company enters only its highest-priority matching group.

## 4. Test these examples yourself

| Search query | Verified result |
|---|---|
| `Everline Foods` | Quillon Agro India Private Limited |
| `EVERLINE   FOODS` | Same company |
| `Lotusfield Healthcare Pvt Ltd` | Two historical matches |
| `Indrayani Healthcare Private Limited` | Two current matches followed by two former matches |
| `Textiles` | 64 unique companies |

## 5. Testing results

| Verification | Result |
|---|---|
| All 90 renamed companies searchable | ✅ Passed |
| Current-name prioritisation | ✅ Passed |
| Duplicate prevention | ✅ Passed |
| Existing CIN search | ✅ Passed |
| Desktop and mobile layouts | ✅ Passed |
| Production build | ✅ Passed |

**18/18 automated tests passed.**

## 6. Handwritten notes

- **Search ranking:** Arranging results according to relevance.
- **Match metadata:** Additional information explaining why a result appeared.
- **Deduplication:** Preventing the same company from appearing multiple times.
- **Data immutability:** Preserving original company records while creating search results.

## Current progress

| Feature | Status |
|---|---|
| CSV loading and validation | ✅ |
| Exact CIN search | ✅ |
| Current company name search | ✅ |
| Previous company name search | ✅ |
| Match prioritisation | ✅ |
| Duplicate prevention | ✅ |
| Fuzzy search and spelling corrections | ⏳ Next |
| State and status filters | Pending |
| Deployment | Pending |

Our next feature is **fuzzy search**, where we will handle spelling mistakes. This will involve an important technical decision about which matching algorithm to use and how to prevent irrelevant results.

---

## 24 · User · 2026-12-31 15:18:32 UTC

Now let's implement fuzzy search. Users should be able to find companies even if they make spelling mistakes in the current or previous name. Prioritise exact matches and explain which algorithm you choose and why.

---

## 25 · Codex progress · 2026-12-31 15:18:36 UTC

I’ll test misspellings against the actual company names first, then add typo tolerance for both current and former names. I’ll also check that exact matches stay first and unrelated queries still give a useful empty result.

---

## 26 · Codex progress · 2026-12-31 15:19:31 UTC

`Chandkia Textiles` and `Evrline Foods` both return zero results with the current search. I’ll use a word-by-word edit-distance algorithm that counts a swapped pair of letters as one mistake. I’ll also guard against matches based only on common words like “Private Limited.”

---

## 27 · Codex progress · 2026-12-31 15:21:26 UTC

The first pass recovered the expected companies in 2,040 generated typo searches across current and former names. I also found a gap in a separate test. `Manthan Logistcs` worked, but adding `Pvt Ltd` hid the results because the CSV spells it out. I’ll add a fallback for that case and label close matches on the page.

---

## 28 · Codex progress · 2026-12-31 15:23:15 UTC

The abbreviation fallback now finds all five `Manthan Logistcs Pvt Ltd` matches. I also verified the desktop and mobile views, including a misspelled former name and a 64-result search across seven pages. I’ll save the typo checks in the test suite so you can rerun them after future changes.

---

## 29 · Codex · 2026-12-31 15:24:31 UTC

## ✅ Feature 4 — Fuzzy search implemented

[Open your updated website](http://127.0.0.1:5174/)

Users can now find companies even when they make spelling mistakes in current or previous names.

Try searching for `Evrline Foods` instead of `Everline Foods`.

Fuzzy search result (`fuzzy-desktop.png`)

The application identifies the correct company and explicitly indicates that it is a **close match**.

## 1. Which algorithm did I choose?

I implemented **Damerau-Levenshtein distance (restricted version)**, also known as Optimal String Alignment.

Let's understand it in simple terms.

Imagine you're playing a spelling game. You are given an incorrectly spelled word and asked to correct it using the fewest possible changes.

The number of changes required is called **edit distance**.

| Incorrect input | Correct spelling | Operation | Distance |
|---|---|---|---:|
| `Manthan` | `Manthan` | No change | 0 |
| `Manthn` | `Manthan` | Insert a letter | 1 |
| `Manthaan` | `Manthan` | Delete a letter | 1 |
| `Manthxn` | `Manthan` | Replace a letter | 1 |
| `Mantahn` | `Manthan` | Swap adjacent letters | 1 |

The smaller the distance, the closer the spelling.

### Why did I choose this algorithm?

| Algorithm | Advantages | Limitations |
|---|---|---|
| Basic substring search | Simple and fast | Misses spelling mistakes |
| Levenshtein distance | Handles missing, extra and incorrect letters | Adjacent swaps generally cost two edits |
| **Damerau-Levenshtein** | Also handles swapped letters as one edit | Requires additional comparison logic |
| Fuse.js | Convenient fuzzy-search library | Requires careful configuration and ranking evaluation |

I chose the restricted Damerau-Levenshtein algorithm because our dataset is small, adjacent-letter mistakes are common, and we can explicitly control how much spelling variation we accept.

It also requires no additional external library or AI API.

---

## 2. How our fuzzy search works

Suppose a customer enters:

`Chandkia Textiles`

The correct spelling is:

`Chandika Textiles`

Here's what happens internally.

```text
          Chandkia Textiles
                  ↓
          Normalise input
                  ↓
          chandkia textiles
                  ↓
         Split into words
                  ↓
       chandkia       textiles
           ↓              ↓
       chandika       textiles
           ↓              ↓
       Distance 1     Distance 0
                  ↓
          Total distance 1
                  ↓
          Accept close match
                  ↓
        Display 5 companies
```

The algorithm compares individual words so that common endings such as `Private Limited` cannot independently cause unrelated companies to appear as spelling corrections.

## 3. How much spelling variation do we allow?

I implemented conservative matching rules.

| Condition | Behaviour |
|---|---|
| Query shorter than four characters | Literal matching only |
| Shorter words | Maximum one edit per word |
| Longer words of eight or more characters | Up to two edits per word |
| Entire search query | Maximum two edits |
| Common legal suffixes alone | No fuzzy suggestions |
| Company identification numbers | Exact matching only |

We also support a fallback between `Pvt Ltd` and `Private Limited` when the original search finds nothing.

These limits are design decisions that we can adjust after observing real search behaviour.

---

## 4. How we prioritise exact matches

Our search engine now follows this ranking order.

| Priority | Match type |
|---|---|
| 1 | Exact company number |
| 2 | Exact current name |
| 3 | Exact previous name |
| 4 | Partial current name |
| 5 | Partial previous name |
| 6 | Fuzzy matches requiring one edit |
| 7 | Fuzzy matches requiring two edits |

When two fuzzy matches have the same edit distance, current-name matches receive priority.

Each company still appears only once.

---

## 5. Actual testing results

I tested these queries using your original dataset.

| Search input | Intended spelling | Results |
|---|---|---:|
| `Chandkia Textiles` | Chandika Textiles | 5 ✅ |
| `Manthan Logistcs` | Manthan Logistics | 7 ✅ |
| `Kaveria Chemicals` | Kaveriya Chemicals | 6 ✅ |
| `Vasundhara Agro` | Vasundhra Agro | 4 ✅ |
| `Falconry Softwre` | Falconry Software | 4 ✅ |
| `Evrline Foods` | Everline Foods | 1 ✅ |
| `Lotusfield Helthcare Pvt Ltd` | Lotusfield Healthcare Pvt Ltd | 2 ✅ |
| `Chandkia Textils` | Chandika Textiles | 5 ✅ |
| `zzzzzzz` | Unrelated input | 0 ✅ |

### Extensive automated testing

I also generated four controlled spelling mistakes for every distinct current and previous name.

| Test category | Cases |
|---|---:|
| 424 distinct current names × 4 | 1,696 |
| 86 distinct previous names × 4 | 344 |
| **Total generated spelling tests** | **2,040** |

All 2,040 controlled cases returned the expected companies. This verifies the tested variations, although other spelling mistakes may still require tuning.

---

## 6. A real issue discovered during development

This is worth recording in your handwritten notebook.

During the first implementation, I tested:

`Manthan Logistcs Pvt Ltd`

| Observation | Result |
|---|---|
| Expected companies | 5 |
| Initial result | 0 |
| Cause | The algorithm treated `Pvt Ltd` and `Private Limited` as different words |
| Correction | Added an abbreviation fallback when the initial search fails |
| Final result | 5 ✅ |

I wrote a regression test that reproduced this failure, confirmed that it failed, implemented the correction and reran the tests.

This is a genuine AI-generated implementation issue discovered during automated testing. You can independently test and understand the correction before discussing it in your demonstration.

---

## 7. Files implemented

| File | Responsibility |
|---|---|
| [fuzzy.ts](../src/fuzzy.ts) | Edit-distance algorithm and spelling comparisons |
| [search.ts](../src/search.ts) | Search ranking and abbreviation fallback |
| [main.tsx](../src/main.tsx) | Close-match indications |
| [companies.test.ts](../src/companies.test.ts) | Automated tests and regression checks |

## 8. Handwritten notes

- **Fuzzy search:** Finding approximately matching text.
- **Edit distance:** Minimum number of permitted changes needed to correct a spelling.
- **Transposition:** Swapping two adjacent characters.
- **Threshold:** Maximum spelling variation allowed.
- **False positive:** An irrelevant company appears.
- **False negative:** A relevant company is missed.
- **Caching:** Reusing previously calculated comparisons to avoid repeated work.
- **Regression testing:** Checking that a correction doesn't break existing functionality.

## 9. Current project progress

| Feature | Status |
|---|---|
| CSV loading and validation | ✅ |
| Exact CIN search | ✅ |
| Current company name search | ✅ |
| Previous company name search | ✅ |
| Fuzzy spelling search | ✅ |
| Intelligent match ranking | ✅ |
| Duplicate prevention | ✅ |
| Responsive design | ✅ |
| State and status filters | ⏳ Next |
| Sorting options | Pending |
| Deployment | Pending |

**All 33 automated tests passed**, including the 2,040 generated spelling cases. The production build and desktop and mobile browser checks also passed.

Our next mandatory feature is **state and status filtering**, which will allow customers to narrow down these search results further.

---

## 30 · User · 2026-12-31 15:25:17 UTC

Now let's implement state and status filters. Users should be able to apply both filters independently or together, with or without a search query. Also provide a clear filters option and explain how you implement it.

---

## 31 · Codex progress · 2026-12-31 15:25:23 UTC

I’ll add state and status filters to the existing search page, then test them alone, together, and with name, typo and CIN searches. I’ll make sure **Clear filters** keeps the search text.

---

## 32 · Codex progress · 2026-12-31 15:26:37 UTC

I checked the expected counts directly from the CSV. Karnataka has 62 companies, and 35 are Active. I’ll use those counts to verify that filtering happens across the full result list before the page is split into groups of ten.

---

## 33 · Codex progress · 2026-12-31 15:27:41 UTC

All 42 automated tests passed, including nine new filter tests. I’ll now check the dropdowns in the browser against all 40 state and status combinations, including what happens when a filter hides an otherwise valid match.

---

## 34 · Codex · 2026-12-31 15:28:49 UTC

## ✅ Feature 5 — State and status filters implemented

[Open your updated website](http://127.0.0.1:5174/)

Both filters are now fully functional and work with current names, previous names, fuzzy searches and company numbers.

Company search with Telangana and Active filters (`filter-desktop.png`)

## 1. How the filters work

| Feature | Behaviour |
|---|---|
| State filter | Displays companies from the selected state |
| Status filter | Displays companies with the selected status |
| Combined filters | Companies must satisfy both conditions |
| Without search query | Filters the entire dataset |
| With search query | Filters matching search results |
| Clear filters | Resets both filters while preserving search text |
| Clear search | Removes search text while preserving filters |
| Pagination | Automatically resets to page one when filters change |

Active filters are highlighted in purple.

## 2. How I implemented it

### Step A — Automatically generate filter options

Instead of manually entering all ten states and four statuses, I extracted them directly from the CSV.

```typescript
states: [...new Set(companies.map(c => c.state))].sort()
```

Let's understand this line.

| Operation | Purpose |
|---|---|
| `map()` | Extracts the state from every company |
| `Set()` | Removes repeated state names |
| `...` | Converts the unique values into an array |
| `sort()` | Arranges them alphabetically |

The advantage is that if FileSure adds companies from Goa tomorrow, Goa will automatically appear in the dropdown without requiring a code change.

### Step B — Remember the selected filters

I used React's `useState` functionality.

```typescript
const [filters, setFilters] = useState(noFilters)
```

Think of React state as the application's temporary memory.

When a user selects Karnataka and Active, the application remembers:

```typescript
{
  state: "Karnataka",
  status: "Active"
}
```

Whenever these values change, React updates the displayed results automatically.

### Step C — Apply the filtering logic

This is the main filtering functionality.

```typescript
return results.filter(company =>
  (!state || company.state === state) &&
  (!status || company.status === status)
)
```

The important programming concepts here are:

- `||` means **OR**.
- `&&` means **AND**.
- `!state` means no state has been selected.

For example, suppose the customer selects Karnataka and Active.

| Company state | Status | Display? |
|---|---|---|
| Karnataka | Active | ✅ Yes |
| Karnataka | Strike Off | ❌ No |
| Maharashtra | Active | ❌ No |
| Telangana | Amalgamated | ❌ No |

Both selected conditions must be satisfied.

## 3. Where filtering happens in our architecture

```text
             600 companies
                    │
                    ▼
             Search engine
                    │
                    ▼
            Ranked matches
                    │
                    ▼
              State filter
                    │
                    ▼
             Status filter
                    │
                    ▼
           Calculate result count
                    │
                    ▼
               Pagination
                    │
                    ▼
           Display company cards
```

**Filtering happens before pagination.**

Otherwise, the application might filter only the ten companies currently visible on the screen, producing incorrect results.

I also used React's `useMemo` to avoid unnecessarily recalculating the search results when only a filter changes.

## 4. Intelligent no-results handling

I implemented two different situations.

**Situation A — No company matches the search**

The application suggests checking the spelling or trying a shorter company name.

**Situation B — Companies exist, but filters are hiding them**

The application explains how many companies match without the filters and provides a recovery button.

Mobile filter recovery (`filter-empty.png`)

This prevents customers from incorrectly assuming that a company doesn't exist.

## 5. Verified testing results

Try these cases yourself.

| Search query | State | Status | Verified results |
|---|---|---|---:|
| Empty | All | All | 600 |
| Empty | Karnataka | All | 62 |
| Empty | All | Active | 339 |
| Empty | Karnataka | Active | 35 |
| Empty | Delhi | Amalgamated | 4 |
| Manthan Logistics | All | All | 7 |
| Manthan Logistics | Telangana | Active | 2 |
| Manthan Logistics | West Bengal | All | 0 |
| Chandkia Textiles | Karnataka | Active | 1 |

### Automated verification

| Test | Result |
|---|---|
| Previous 33 automated tests | ✅ Passed |
| Nine new filter tests | ✅ Passed |
| All 40 state/status combinations in browser | ✅ Passed |
| Fuzzy search with filters | ✅ Passed |
| Previous-name search with filters | ✅ Passed |
| Clear filters preserving search text | ✅ Passed |
| Mobile responsiveness | ✅ Passed |
| Production build | ✅ Passed |

**42/42 automated tests passed.**

## 6. Files modified

| File | Responsibility |
|---|---|
| [filters.ts](../src/filters.ts) | Filter options and filtering logic |
| [filters.test.ts](../src/filters.test.ts) | Automated filter tests |
| [main.tsx](../src/main.tsx) | Dropdowns, clear filters and result handling |
| [styles.css](../src/styles.css) | Desktop and mobile styling |

## 7. Current project progress

| Feature | Status |
|---|---|
| CSV loading and validation | ✅ |
| Company number search | ✅ |
| Current company name search | ✅ |
| Previous company name search | ✅ |
| Fuzzy search | ✅ |
| Intelligent ranking | ✅ |
| Duplicate prevention | ✅ |
| State and status filters | ✅ |
| Clear filters | ✅ |
| Pagination | ✅ |
| No-results handling | ✅ |
| Responsive design | ✅ |
| Comprehensive final review | Pending |
| GitHub and deployment | Pending |
| Submission materials | Pending |

**We have now implemented all four core functional requirements specified by FileSure.**

My recommendation for the next stage is to critically review the entire application against their original assessment criteria, identify genuine weaknesses and improve the user experience before adding optional features.

---

## 35 · User · 2026-12-31 15:31:47 UTC

Now let's critically review the entire application against FileSure's original assessment criteria. Test all the features, identify any bugs, edge cases and UI/UX improvements. Explain your findings before making any changes. And I have noticed in the application there are some status flags maybe. Those are strike off, active, MLA gameted. So a user might get confused about this. So maybe in the search tips you can list of this status flags and give the meaning of it so that in the search tips if a user, users want to know what are these status actually mean. So they can actually, you know, get the meaning out of it

---

## 36 · Codex progress · 2026-12-31 15:31:54 UTC

I’ll audit the running app against FileSure’s brief, check results against the CSV, and test desktop, mobile and keyboard use. I’ll report what I find before editing any project files. I’ll also verify plain-English definitions for the four status labels, including *Amalgamated*.

---

## 37 · Codex progress · 2026-12-31 15:33:32 UTC

The 42 existing tests passed, but broader checks found two search problems. Removing parentheses from `(India)` hid the intended record in all 20 affected rows. Also, `Lotusfield Healthcare Pvt Ltd` returns two former-name matches and misses the current company spelled `Private Limited`. I’ll verify both in the browser and check how the page handles recovery.

---

## 38 · Codex progress · 2026-12-31 15:34:27 UTC

I checked all 600 displayed cards against the CSV and found no data discrepancies. All 40 state/status combinations also returned the expected counts. I’m now testing long inputs, mistyped CINs, and whether people can recover from an empty search on a phone.

---

## 39 · Codex progress · 2026-12-31 15:34:54 UTC

**Pre-change review** — All 42 tests and the production build passed. The main risks are missed companies when punctuation, spacing or legal endings vary, and exact-only CIN lookup when a digit is mistyped. A 10,000-character paste stayed responsive but got generic spelling advice. On mobile, the page number is only at the bottom.

Your status-label concern is also confirmed. Search tips is one paragraph with no definitions. I’ll add the four meanings there and keep the search rules, filters and pagination unchanged for your review.

---

## 40 · Codex progress · 2026-12-31 15:36:17 UTC

The status guide is in Search tips, and the 42 tests still pass. I’ll check the production build at phone and desktop widths and confirm that opening the guide leaves the query and filters intact.

---

## 41 · Codex · 2026-12-31 15:37:32 UTC

# FileSure — Critical application review

I reviewed the application against FileSure's original assessment criteria, ran the automated tests, independently checked the CSV and tested the website in Chrome at desktop and mobile widths.

**My assessment is that the application has a strong foundation, but I would make several improvements before submitting it.** The most important issues concern search accuracy and user experience.

[Open the current application](http://127.0.0.1:5174/)

---

# 1. Overall assessment against FileSure's criteria

| Evaluation criterion | Weightage | Current assessment |
|---|---:|---|
| AI steering | 35 | Strong evidence of incremental development and testing |
| System architecture | 20 | Good, with opportunities to improve maintainability |
| Functionality | 20 | Core functionality works, but several search edge cases remain |
| Presentation | 15 | Pending your demonstration video |
| Design | 10 | Professional and responsive, with room for refinement |

I wouldn't assign an exact predicted score because FileSure's automated evaluation, assessment of your conversations and presentation remain unknown.

# 2. Actual testing results

| Test performed | Result |
|---|---|
| Existing automated tests | ✅ 42/42 passed |
| Company records displayed and checked against CSV | ✅ 600/600 |
| Exact CIN searches | ✅ 600/600 |
| Current registered names | ✅ 600/600 |
| Previous company names | ✅ 90/90 |
| Controlled spelling mistake tests | ✅ 2,040/2,040 |
| State and status combinations | ✅ 40/40 |
| Pagination across all 60 pages | ✅ Passed |
| Duplicate company preservation | ✅ Passed |
| Keyboard navigation and Escape | ✅ Passed |
| CSV loading failure and retry | ✅ Passed |
| Desktop and mobile layouts | ✅ Passed |
| Production build | ✅ Passed |

I also tested the clipboard success and failure behaviour using a simulated clipboard, preserving your actual clipboard contents.

However, passing these tests doesn't guarantee that every realistic customer search works. I deliberately tested situations outside our existing test suite.

---

# 3. Bugs and edge cases discovered

## 🔴 Issue 1 — Company abbreviations can hide correct results

**Priority: High**

This is the most important issue I discovered.

Try searching for:

`Lotusfield Healthcare Pvt Ltd`

The application currently returns two companies that previously had this name.

However, another company exists with the current registered name:

**Lotusfield Healthcare Private Limited**

That company is missing from the results.

### Why does this happen?

Our existing algorithm expands abbreviations only when the initial search returns zero results.

```text
Search for Pvt Ltd
         ↓
Two previous-name matches found
         ↓
Algorithm stops searching for alternatives
         ↓
Private Limited company is missed
```

I tested abbreviation variations systematically.

| Test | Missed records |
|---|---:|
| Current names converted from Private Limited to Pvt Ltd | 26 / 506 |
| Previous names with alternative legal endings | 27 / 77 |

### Recommended correction

Search both normalised and original names consistently. Preserve exact original matches at the highest priority and include equivalent abbreviation matches.

---

## 🔴 Issue 2 — Parentheses prevent valid matches

**Priority: High**

There are 20 companies containing `(India)` in their registered names.

Consider this actual company:

`Orchidale Electricals (India) Private Limited`

| Customer input | Current result |
|---|---|
| Orchidale Electricals (India) Private Limited | ✅ Found |
| Orchidale Electricals India Private Limited | ❌ Zero results |

I tested all 20 affected companies by removing their parentheses.

**All 20 searches missed their intended company.**

### Recommended correction

Normalise punctuation during comparison while preserving original registered names for display.

---

## 🔴 Issue 3 — Missing spaces and hyphens

**Priority: High**

| Search query | Current results | Expected behaviour |
|---|---:|---|
| `Manthan Logistics` | 7 | Correct |
| `ManthanLogistics` | 0 | Find relevant companies |
| `Chandika-Textiles` | 0 | Find Chandika Textiles |
| `Chandika Textiles` | 5 | Correct |

Our current normalisation removes additional spaces, but it doesn't handle missing spaces.

I also systematically removed the first space from each complete current company name. All 600 modified queries missed the intended record.

### Recommended correction

Maintain an additional compact representation of searchable names.

```text
Original
Manthan Logistics Private Limited

Normalised
manthan logistics private limited

Compact
manthanlogisticsprivatelimited
```

This would allow us to recognise names even when users omit spaces.

---

## 🟠 Issue 4 — Company number typo handling

**Priority: High**

The original assignment mentions finding companies by company number even with spelling mistakes.

Our current implementation requires an exact CIN.

| Input | Result |
|---|---|
| `U16488TG1997PTC100685` | ✅ Correct company |
| `U16488TG1997PTC100686` | ❌ No exact match |
| `U16488 TG1997PTC100685` | ❌ Check your CIN |
| `100685` | ❌ Check your CIN |

We previously chose strict CIN matching to prevent incorrect identification. That remains a sensible precaution, but the customer needs a recovery option.

### Recommended correction

Display a suggested correction that requires confirmation.

> **No exact CIN found**
>
> Did you mean `U16488TG1997PTC100685`?
>
> View suggested company

We should never silently present an approximate CIN as an exact result.

---

## 🟠 Issue 5 — Numbers accidentally typed instead of letters

**Priority: Medium**

A customer might enter:

`Chand1ka Textiles`

Instead of:

`Chandika Textiles`

The current application returns zero results because fuzzy matching is disabled whenever the query contains a digit.

### Recommended correction

Distinguish probable CIN inputs from company names containing accidental numerical characters.

---

## 🟠 Issue 6 — Extremely long and meaningless inputs

**Priority: Medium**

I entered a 10,000-character search query.

The website remained responsive and displayed a no-results message. However, it gave the same generic advice used for ordinary spelling mistakes.

I also tested punctuation.

| Input | Behaviour |
|---|---|
| Empty spaces | Displays all 600 companies |
| `!!!` | No companies found |
| `(` | Returns 20 companies |
| `zzzzzzz` | No companies found |
| 10,000 characters | Generic no-results message |

Searching for `(` returns companies containing parentheses. Although technically consistent with substring matching, it isn't particularly useful.

### Recommended correction

- Provide specific guidance for excessively long inputs.
- Reject punctuation-only searches.
- Avoid unnecessary fuzzy calculations for invalid input.

FileSure explicitly mentions evaluating empty, incorrect and very long queries, so this deserves attention.

---

## 🟡 Issue 7 — Incomplete dataset detection

**Priority: Low to medium**

I simulated a CSV response containing only 19 valid company records.

The application loaded those 19 records without warning.

Our validation successfully detects malformed data, missing columns and duplicate CINs. However, it cannot currently recognise an incomplete but structurally valid dataset.

For this assignment, we could add a build-time validation check confirming that the supplied dataset contains the expected 600 records.

---

# 4. UI/UX review

## Your observation about status flags

This is a genuine usability concern.

A first-time visitor might understand **Active** but have no idea what **Amalgamated** means.

I have implemented your suggested improvement inside Search tips, after reporting the findings. This is the only application feature I changed during this review.

### Updated Search tips

Updated Search tips with company status explanations (`review-after-1280.png`)

The section now contains two parts:

- **How to search**
- **Company statuses**

The definitions use the same coloured badges as the company cards.

| Status | Meaning |
|---|---|
| 🟢 Active | The company remains registered. This alone doesn't establish its financial health. |
| 🔴 Strike Off | The Registrar has removed the company's name from the register. |
| 🔵 Amalgamated | The company merged with another company. |
| 🟠 Under Liquidation | A liquidator is winding up the company and handling its assets and debts. |

I checked the terminology against the [Companies Act, 2013](https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf?v=20260526072457) and the [Insolvency and Bankruptcy Board of India's liquidation guidance](https://ibbi.gov.in/uploads/faqunclaimedproceeds/FAQs%20on%20Unclaimed%20Proceeds%20of%20Liquidation%20Process.pdf).

Opening and closing Search tips preserves the current search and filters. I verified this on desktop and mobile.

---

## Additional UI/UX improvements I recommend

### A. Highlight matching words

**Priority: High**

When someone searches for `Chandika`, visually highlight the matched portion.

> **Chandika** Textiles Private Limited  
> **Chandika** Textiles India Private Limited

This helps customers quickly understand why a result appeared.

The same approach should work for previous names.

### B. Improve fuzzy search feedback

**Priority: High**

Currently, the application says:

> 5 close matches

We could make this more informative.

> Showing close matches for “Chandkia Textiles”
>
> Did you mean **Chandika Textiles**?

The corrected suggestion could be clickable when there is a sufficiently clear correction.

### C. Improve mobile pagination

**Priority: Medium**

There are 60 pages in the unfiltered directory.

Currently, users must scroll past ten company cards to reach the pagination controls. The mobile layout also hides the current result range near the top.

I recommend:

- Displaying the current result range on mobile.
- Adding page navigation near the results heading.
- Allowing direct page selection.

### D. Make search examples more informative

**Priority: Medium**

Our existing examples demonstrate company name, previous name and CIN searches, but a new customer might not understand what each example demonstrates.

We could label them more clearly.

| Example type | Clickable example |
|---|---|
| Company name | Chandika Textiles |
| Former name | Everline Foods |
| Spelling mistake | Manthan Logistcs |
| CIN | U16488TG1997PTC100685 |

This would allow visitors to discover the application's functionality without reading instructions.

### E. Add shareable search URLs

**Priority: Medium**

Currently, refreshing the page resets the search and filters.

A professional user might want to share a particular search with a colleague.

For example:

```text
?q=Manthan+Logistics&state=Telangana&status=Active
```

Opening that link should restore the corresponding search results.

### F. Clarify the sample dataset

Since the provided companies are fictional, I recommend adding a subtle footer:

> Demonstration dataset containing 600 fictional companies.

This avoids giving visitors the impression that they are accessing verified, live government records.

---

# 5. System architecture review

Our current architecture is appropriate for the assignment.

| Component | Responsibility | Assessment |
|---|---|---|
| `companies.ts` | CSV parsing and validation | Good |
| `search.ts` | Search logic and ranking | Needs normalisation improvements |
| `fuzzy.ts` | Typo matching | Good foundation |
| `filters.ts` | State and status filtering | Good |
| `CompanyCard.tsx` | Company result display | Good |
| `SearchTips.tsx` | Search guidance and status definitions | Implemented |
| `main.tsx` | User interface and application state | Could be further separated |
| Test files | Automated verification | Strong foundation |

I recommend eventually separating the search bar, filter controls, pagination and empty-result components from `main.tsx`.

This will make live modifications easier during the interview.

We still don't need a backend or database for this dataset.

---

# 6. How this review strengthens your AI steering

This review is particularly valuable because FileSure allocates 35 marks to AI steering.

You have now demonstrated several important behaviours.

- You requested a critical review after implementation.
- You asked for testing beyond the existing automated test suite.
- You requested findings before corrections.
- You independently identified a customer usability problem involving company statuses.
- You suggested a specific improvement.

We also discovered a genuine weakness in my earlier implementation.

I initially handled abbreviations through a fallback that activates only when no results exist. The new tests demonstrated that this approach can hide valid companies.

That is a useful example of why AI-generated solutions require independent verification.

---

# 7. Recommended improvement roadmap

I suggest we address the remaining issues in this order.

| Priority | Improvement | Status |
|---|---|---|
| P0 | Company status explanations | ✅ Completed |
| P0 | Abbreviation matching corrections | Pending |
| P0 | Parentheses and punctuation normalisation | Pending |
| P0 | Missing spaces and hyphen handling | Pending |
| P0 | CIN typo suggestions | Pending |
| P1 | Invalid and extremely long input handling | Pending |
| P1 | Search result highlighting | Pending |
| P1 | Improved spelling correction feedback | Pending |
| P1 | Mobile pagination improvements | Pending |
| P2 | Shareable URLs | Optional |
| P2 | Sorting options | Optional |
| P2 | Architecture refactoring | Optional |

## Final verdict

The application is functional, visually consistent and responsive. All 42 existing automated tests and the production build pass after the Search tips update.

However, the additional testing exposed real search accuracy problems that FileSure's automated assessment could encounter.

**I recommend fixing search normalisation first.** It addresses multiple confirmed weaknesses in the existing application and will improve functionality without introducing unnecessary complexity.

I've left those search-related issues unchanged so you can review the findings and direct the next implementation yourself.

---

## 42 · User · 2026-12-31 15:39:30 UTC

Now let's fix the search normalisation issues. Handle parentheses, hyphens and missing spaces in both current and previous company names. Prioritise exact matches, test the changes and explain how you implement it.

---

## 43 · Codex progress · 2026-12-31 15:39:33 UTC

I’ll reproduce the missed searches first, then update matching for both current and former names. I’ll check that exact spellings stay first, each CIN appears once, and the cards keep the original registered names.

---

## 44 · Codex progress · 2026-12-31 15:41:25 UTC

I reproduced the misses with `Manthan-Logistics`, `EverlineFoodsPvtLtd`, and `Orchidale Electricals India Private Limited`. I also found seven groups where the CSV contains both `India` and `(India)` spellings. I’ll test that both records appear and the spelling you typed comes first.

---

## 45 · Codex progress · 2026-12-31 15:42:36 UTC

All 12 new cases pass. One existing typo test expected only the Delhi record for `Indrayani Packaging (India)`, but there’s also a Tamil Nadu record with `India` written without parentheses. I verified both CINs in the CSV and will update the test to require both, while still rejecting unrelated results.

---

## 46 · Codex progress · 2026-12-31 15:43:54 UTC

The full test suite and browser checks passed. I also caught a side effect while testing short queries. Joining every word made `tel` match 506 companies because those letters span the boundary in `Private Limited`. I’ll tighten short-fragment matching and add a regression test for that case.

---

## 47 · Codex · 2026-12-31 15:44:55 UTC

Implemented and tested search normalisation for **both current and previous company names**.

[Open the updated application](http://127.0.0.1:5174/)

## 1. What works now

| Search query | Result |
|---|---|
| `Manthan Logistics` | 7 companies |
| `Manthan-Logistics` | Same 7 companies |
| `ManthanLogistics` | Same 7 companies |
| `EverlineFoodsPvtLtd` | Correct company with its former name highlighted |
| `Orchidale Electricals India Private Limited` | Finds the registered name containing `(India)` |
| `Evrline-Foods` | Handles both the typo and hyphen |
| `(-)` | No results |

## 2. How I implemented it

Imagine a company registered as `Orchidale Electricals (India) Private Limited`.

The search engine creates three temporary versions for comparison.

| Version | Purpose |
|---|---|
| `orchidale electricals (india) private limited` | Exact matching |
| `orchidale electricals india private limited` | Word-based fuzzy matching |
| `orchidaleelectricalsindiaprivatelimited` | Matching missing spaces and punctuation |

We apply the same process to the user's search query.

The original company names remain untouched in the CSV and on the result cards.

## 3. Search priority

Results appear in this order.

1. Exact current name
2. Exact former name
3. Normalised current name
4. Normalised former name
5. Partial current name
6. Partial former name
7. Fuzzy matches

Each company appears only once, identified by its CIN.

## 4. An interesting bug I discovered

Removing every space caused `tel` to match **506 companies** because of the letters inside Priva**te L**imited.

I fixed this by restricting joined-word matching for queries shorter than five characters, while allowing joined initials at the beginning of a name.

This is a useful example for your project notes because it demonstrates why testing an AI-generated implementation matters.

## 5. Test results

| Verification | Result |
|---|---|
| All 600 current company names | ✅ Passed |
| All 90 previous-name records | ✅ Passed |
| All 20 parenthesised records | ✅ Passed |
| 1,936 distinct formatting queries | ✅ Passed |
| All 56 automated tests | ✅ Passed |
| Desktop and mobile browser tests | ✅ Passed |
| Production build | ✅ Passed |

I also updated the Search Tips section. CIN matching remains strict, and the existing `Pvt Ltd` abbreviation fallback still runs when the initial search returns no results.

**Key takeaway for your handwritten notes:** Normalisation removes formatting differences before comparison. Fuzzy search handles actual spelling mistakes. Keeping these separate improves search accuracy and ranking.

---

## 48 · User · 2026-12-31 15:45:14 UTC

Now let's fix the abbreviation issue. Users should find all matching companies whether they type Pvt Ltd, Pvt. Ltd. or Private Limited. Prioritise exact matches, test the changes and explain how you implement it.

---

## 49 · Codex progress · 2026-12-31 15:45:17 UTC

I’ll reproduce the missing results with all three suffixes, then update the ranking so an exact spelling comes first without hiding other matching companies. I’ll test current and former names together.

---

## 50 · Codex progress · 2026-12-31 15:46:12 UTC

I confirmed the bug with `Lotusfield Healthcare`. The abbreviated search found two former-name records and stopped. The expanded search found only the current Delhi record. I’ll make all three spellings return all three CINs and keep the exact spelling first.

---

## 51 · Codex progress · 2026-12-31 15:48:05 UTC

All 63 automated tests passed. I also checked 1,095 searches against the CSV, covering every distinct private-company name with all three suffixes. Each search returned the expected CINs once, with exact spellings first. I’ll now verify the result cards and filters at desktop and phone widths.

---

## 52 · Codex · 2026-12-31 15:48:43 UTC

Fixed the abbreviation issue for both **current and previous company names**.

[Open the updated application](http://127.0.0.1:5174/)

## 1. What was the problem?

Previously, the search engine tried alternative abbreviations only when the initial search returned zero results. This meant some valid companies were being hidden.

Here is a real example from your CSV.

| Search query | Before | After |
|---|---:|---:|
| Lotusfield Healthcare Pvt Ltd | 2 | 3 |
| Lotusfield Healthcare Pvt. Ltd. | 2 | 3 |
| Lotusfield Healthcare Private Limited | 1 | 3 |

All three searches now return the same companies.

## 2. How I implemented it

I used a technique called **canonicalisation**, which means converting different representations into one standard format for comparison.

| User input | Internal comparison format |
|---|---|
| `Pvt Ltd` | `private limited` |
| `Pvt. Ltd.` | `private limited` |
| `Private Limited` | `private limited` |
| `PvtLtd` | `private limited` |

This conversion applies to the search query and both company name fields.

The original registered names remain unchanged on the result cards. I also kept `Limited` separate because it represents a different company suffix.

## 3. How ranking works

The search engine remembers the original spelling before normalisation.

- **First:** Exact current-name matches.
- **Second:** Exact former-name matches.
- **Third:** Equivalent abbreviations and formatting variations.
- **Fourth:** Partial matches.
- **Last:** Fuzzy spelling matches.

When equivalent matches have the same priority, current names appear first. Each CIN appears only once.

## 4. Testing results

| Verification | Result |
|---|---|
| 506 applicable current-name records | ✅ Passed |
| 77 applicable former-name records | ✅ Passed |
| 1,095 abbreviation searches | ✅ Passed |
| Abbreviations combined with spelling mistakes | ✅ Passed |
| All 63 automated tests | ✅ Passed |
| Desktop and mobile browser tests | ✅ Passed |
| Production build | ✅ Passed |

I also updated the Search Tips section to explain abbreviation support.

**For your handwritten notes:** The original implementation used a fallback strategy. The problem was that a successful search could still be incomplete. Canonicalisation solves this by comparing equivalent spellings together in a single search while preserving the original spelling for ranking and display.

---

## 53 · User · 2026-12-31 15:51:04 UTC

Now let's handle edge cases like empty searches, special characters, incorrect CINs and very long search queries. Provide helpful messages to the user, test the changes and explain how you implement it.

---

## 54 · Codex progress · 2026-12-31 15:51:07 UTC

I’ll check how the app handles each case today, then add guidance that tells users what to try next. I’ll also make sure the new checks preserve filters, valid name searches, and exact CIN lookup.

---

## 55 · User · 2027-01-01 06:42:51 UTC

continue

---

## 56 · User · 2027-01-01 06:43:23 UTC

continue

---

## 57 · Codex progress · 2027-01-01 06:44:32 UTC

The longest current or former name in the CSV is 45 characters. I’ll use a 100-character limit after trimming outer spaces, with a message that lets users edit a long paste. Blank searches will keep browsing and filters available. I’ll also distinguish an incomplete CIN from a correctly formatted CIN that’s missing from this directory.

---

## 58 · Codex progress · 2027-01-01 06:46:51 UTC

The 20 new input tests passed. One existing test that runs 1,696 typo searches exceeded its five-second limit. The app was cleaning the same stored names on every keystroke, so I’ll reuse those cleaned names and rerun the test with its original timeout.

---

## 59 · Codex progress · 2027-01-01 06:48:44 UTC

All 83 automated tests and the production build passed. The large typo test finished in 1.75 seconds on the rerun. I’m now checking how the messages look on desktop and mobile, including whether users can clear an invalid query without losing their filters.

---

## 60 · Codex · 2027-01-01 06:49:25 UTC

Implemented all four edge cases with helpful messages and recovery options.

[Open the updated application](http://127.0.0.1:5174/)

## 1. How the application behaves now

| User input | Application behaviour |
|---|---|
| Empty search | Shows all 600 companies. Submitting displays guidance. |
| Only spaces | Treats it as an empty search. |
| `@#$%!` | Asks the user to enter a company name or CIN. |
| `Manthan@Logistics` | Finds the correct seven companies. |
| `U16488` | Explains that a CIN requires 21 characters and the user entered six. |
| Incorrect CIN format | Explains the format and provides an example. |
| Correctly formatted but unknown CIN | Explains that the CIN isn't in the directory. |
| More than 100 characters | Asks the user to shorten their search. |
| Unrelated company name | Suggests alternative ways to search. |

## 2. How I implemented it

I added an **input validation layer** before the search algorithm.

```text
User enters a query
        ↓
Remove unnecessary outer spaces
        ↓
Check for empty input
        ↓
Check query length
        ↓
Check for symbols-only input
        ↓
Identify CIN or company name
        ↓
Validate CIN or perform name search
        ↓
Display results or helpful guidance
```

This prevents unnecessary searching when the input is invalid.

### Important design decisions

- **100-character limit:** The longest company name in our dataset is 45 characters. This provides sufficient room for normal searches.
- **No silent truncation:** Users can edit their complete pasted query.
- **Strict CIN matching:** An incorrect CIN never triggers fuzzy matching.
- **Preserve filters:** Clearing an invalid search keeps the selected state and status.
- **Accessibility:** Error messages are connected to the search field for screen-reader users.

## 3. Performance improvement

During testing, an existing spelling-mistake test exceeded its five-second timeout.

I discovered that the application was repeatedly normalising the same company names during every search.

I introduced **caching**, which allows the application to reuse previously normalised company names.

| Performance test | Execution time |
|---|---:|
| Before optimisation | 5.62 seconds |
| After optimisation | 1.75 seconds |

That's approximately a **69% reduction** in execution time for that test.

## 4. Testing results

| Test | Result |
|---|---|
| 20 new edge-case tests | ✅ Passed |
| All 83 automated tests | ✅ Passed |
| All 600 exact CIN lookups | ✅ Passed |
| 100,000-character input | ✅ Passed |
| Desktop layout | ✅ Passed |
| Mobile layouts at 390px and 320px | ✅ Passed |
| Production build | ✅ Passed |

**For your handwritten notes:** Input validation protects the search algorithm from invalid queries. Helpful error messages guide users towards successful searches. Caching improves performance by avoiding repeated calculations.

This directly addresses FileSure's assessment criterion concerning empty, incorrect and very long inputs.

---

## 61 · User · 2027-01-01 06:57:34 UTC

Now let's improve the styling of the complete page. Currently it is looking like a really ordinary application. It doesn't feel product-ready application even the drag menu, drop-down menu seems very unprofessional and unstylish. And I want it to look product-ready, production-ready styling. And improve all the list. There are 600 list. Suggest some stylings

---

## 62 · Codex progress · 2027-01-01 06:57:37 UTC

I’ll inspect the full page and the dropdowns, then redesign the search area, filters, and company list together. I’ll check the result on desktop and mobile and keep the search behavior intact.

---

## 63 · Codex progress · 2027-01-01 06:58:25 UTC

I recommend a compact table on desktop so people can compare similar names, states, and CINs at a glance. On phones, I’ll keep the same details in stacked cards. I’ll also give the dropdowns clear selected states and keyboard controls, and add numbered pages so users can move through all 600 records faster.

---

## 64 · Codex progress · 2027-01-01 07:01:22 UTC

The new dropdowns and page controls are in place. I’m adding a table and a card view so you can try both layouts. The small colored marks come from each company’s CIN, which gives similarly named records a consistent visual cue.

---

## 65 · Codex progress · 2027-01-01 07:04:35 UTC

The new layout is wired up. I’m refining the skyline, spacing, and colors now, then I’ll check how the page handles long names, former-name labels, and the widest status, “Under Liquidation.”

---

## 66 · Codex progress · 2027-01-01 07:08:40 UTC

The first browser pass showed that the skyline made the example searches harder to read on narrow screens. I’ve darkened that area and kept the CIN example available on phones. I’m now checking every page against the CSV for missing or repeated records.

---

## 67 · Codex progress · 2027-01-01 07:09:33 UTC

The browser tests found all 600 CINs in the expected order at each of the three screen widths. I also found that 35 groups of companies with identical names shared a visual mark. I’ll adjust those marks so each company in a same-name group is easier to distinguish.

---

## 68 · Codex · 2027-01-01 07:11:19 UTC

I've redesigned the entire application with a more professional financial-product aesthetic while retaining FileSure's purple branding.

**[Open the redesigned application](http://127.0.0.1:5174/)**

### 1. New visual design

- Custom illustrated skyline and gradient search section.
- Professional Inter typography.
- Refined spacing, shadows, borders and hover effects.
- Consistent colour-coded company status badges.

### 2. Two ways to browse all 600 companies

| Table view | Card view |
|---|---|
| View screenshot (`table.png`) | View screenshot (`cards.png`) |
| Compact, easy comparison | Spacious, detailed presentation |

I recommend **table view as the desktop default** because CAs, lawyers and business owners can compare multiple companies quickly.

### 3. Professional dropdowns

Preview the redesigned dropdown (`dropdown.png`)

- Custom dropdown menus with rounded corners and shadows.
- Selected-option checkmarks.
- Colour-coded status indicators.
- Keyboard navigation and touch support.

### 4. Improved company listings

- Distinct decorative icons for companies sharing identical names.
- Sticky table headings.
- Numbered pagination.
- Options to display 10, 25 or 50 companies per page.
- Responsive mobile layout (`phone.png`).

### 5. Verification

| Test | Result |
|---|---|
| All 90 automated tests | ✅ Passed |
| All 600 company records | ✅ Verified |
| Desktop and mobile layouts | ✅ Passed |
| Dropdown keyboard and touch controls | ✅ Passed |
| Production build | ✅ Passed |

The existing search algorithms and ranking remain unchanged. The company icons are decorative identifiers generated for the fictional dataset.

The redesigned application is running locally and ready for your visual review.

---

## 69 · User · 2027-01-01 07:13:35 UTC

Now let's critically review the entire application once again against FileSure's original assessment criteria. Identify any remaining bugs, UI/UX improvements and things we might have missed before deployment. Explain your findings first.

---

## 70 · Codex progress · 2027-01-01 07:13:38 UTC

I’ll review the app against FileSure’s brief, run the tests, and check the production build on desktop and mobile. I’ll report what I can reproduce, what’s a design suggestion, and what’s still missing for submission before changing any code.

---

## 71 · Codex progress · 2027-01-01 07:15:31 UTC

All 90 tests passed, and the app’s CSV matches the original file byte for byte. I found a gap outside the existing tests. `Manthan Logistcs` and `ManthanLogistics` each return seven companies, but `ManthanLogistcs` returns none. I’m checking how often this happens and looking for similar gaps in the interface.

---

## 72 · Codex progress · 2027-01-01 07:17:25 UTC

The production build passed the full 600-record check at desktop and phone widths. I also confirmed that a valid CIN shows an error from the second character through the twentieth, and that the Find company button’s keyboard focus outline blends into the form. I’ll separate those fixes from optional polish and submission requirements.

---

## 73 · Codex · 2027-01-01 07:18:15 UTC

# FileSure — Final pre-deployment review

I've critically reviewed the application against FileSure's original assessment criteria, including the production build, search accuracy, all 600 companies, responsive design, accessibility and submission requirements.

**My verdict:** The application is visually ready and functionally strong. I recommend one final round of targeted improvements before deployment.

I haven't changed any application code during this review.

---

## 1. Assessment against FileSure's criteria

| Assessment criterion | Weight | My assessment |
|---|---:|---|
| AI steering | 35 | Strong development process |
| System architecture | 20 | Strong, with documentation pending |
| Functionality | 20 | Good, with remaining search issues |
| Presentation | 15 | Pending video demonstration |
| Design | 10 | Strong, with minor UX improvements |

I wouldn't assign an overall numerical score yet because FileSure independently evaluates your AI conversations and video presentation.

## 2. Remaining bugs and search issues

### 🔴 Priority 1 — Combined spelling mistakes and missing spaces

This is the most important remaining search issue.

| Search query | Expected | Actual |
|---|---:|---:|
| `Manthan Logistics` | 7 | 7 ✅ |
| `ManthanLogistics` | 7 | 7 ✅ |
| `Manthan Logistcs` | 7 | 7 ✅ |
| `ManthanLogistcs` | 7 | 0 ❌ |
| `EvrlineFoods` | 1 | 0 ❌ |
| `ChandkiaTextiles` | 5 | 0 ❌ |

I generated a combined missing-space and spelling-mistake test across the entire dataset.

- Current company names recovered — **0/600**
- Previous company names recovered — **0/90**

**Why this happens:** Our fuzzy algorithm compares individual words. When two words are joined, it struggles to identify the correct word boundaries.

**Recommended fix:** Introduce an additional fuzzy comparison for joined names, with safeguards against unrelated matches.

### 🔴 Priority 2 — Incomplete and alternative abbreviations

Our previous abbreviation improvement works for the three requested spellings, but other common variations still fail.

| Query | Actual results |
|---|---:|
| `Manthan Logistics Private Limited` | 5 ✅ |
| `Manthan Logistics Pvt Ltd` | 5 ✅ |
| `Manthan Logistics Pvt. Ltd.` | 5 ✅ |
| `Manthan Logistics Pvt` | 0 ❌ |
| `Manthan Logistics Private Ltd` | 0 ❌ |
| `Manthan Logistics Pvt Limited` | 0 ❌ |
| `Aarohan Agro Ltd` | 0 ❌ |

This also creates an unpleasant experience while typing because results disappear midway through entering an abbreviation.

**Recommended fix:** Support incomplete and mixed legal suffixes while preserving the distinction between Limited and Private Limited companies.

### 🟠 Priority 3 — Incorrect search results across word boundaries

I discovered another issue caused by our missing-space normalisation.

| Query | Companies returned |
|---|---:|
| `ateli` | 506 |
| `telim` | 506 |
| `elimi` | 515 |

These fragments occur when words such as `Private Limited` are joined together.

We previously fixed this for short queries such as `tel`, but the problem remains for longer fragments.

**Recommended fix:** Introduce smarter word-boundary matching for generic legal suffixes.

### 🟠 Priority 4 — Numbers accidentally entered in company names

| Query | Result |
|---|---|
| `Manthan Logistics` | 7 companies |
| `Manthan L0gistics` | 0 companies |
| `Chand1ka Textiles` | 0 companies |

Our fuzzy search currently disables itself whenever a digit appears.

**Recommended fix:** Allow controlled spelling corrections in company names containing accidental digits while maintaining strict CIN matching.

---

## 3. UI/UX improvements

### ① CIN validation appears too early

While typing a valid CIN, the application displays an error immediately after the second character. It continues until all 21 characters are entered.

This makes users feel they are doing something wrong during normal typing.

**My recommendation**

| User situation | Suggested feedback |
|---|---|
| Typing `U16488` | 6 of 21 characters entered |
| Typing a valid CIN | Neutral progress indicator |
| Submitting an incomplete CIN | Validation error |
| Entering an incorrect format | Helpful correction message |
| Entering a valid CIN | Exact company result |

### ② Highlight matching text

Currently, users must visually identify which part of a company name matched their search.

For example, searching for `Manthan` could display:

> **Manthan** Logistics Private Limited

Use a subtle lavender highlight consistent with FileSure's branding.

This would be especially helpful when comparing similar companies and previous names.

### ③ Improve keyboard accessibility

I identified two issues during browser testing.

- The Find company button has a white keyboard focus outline against a white background.
- Rapid keyboard selection in the state dropdown can occasionally miss the intended selection. Normal keyboard navigation passed.

The search placeholder could also use slightly stronger contrast.

### ④ Preserve search state after refreshing

Currently, refreshing the page clears the search query, selected filters and pagination.

A professional directory could preserve them through URL parameters.

For example:

`?q=Manthan&state=Telangana&status=Active`

This would also let users share a specific search result.

### ⑤ Improve navigation through long lists

When users select 50 companies per page, they have to scroll considerably to return to the search box.

I suggest adding a small **Back to search** button that appears after scrolling.

### ⑥ Add sorting options

The current table looks professional. Sorting would make it more useful for business users.

- Company name A–Z
- Company name Z–A
- Recently incorporated
- Oldest incorporated
- Highest paid-up capital
- Lowest paid-up capital

Search relevance should remain the default.

---

## 4. What is already working well

I verified these independently during this review.

| Test | Result |
|---|---|
| Original CSV matches application CSV | ✅ Identical |
| Current company name search | ✅ 600/600 |
| Previous company name search | ✅ 90/90 |
| Controlled single-letter spelling mistakes | ✅ 690/690 |
| Missing first space | ✅ 690/690 |
| Exact CIN lookup | ✅ 600/600 |
| Incorrect CIN rejection in tested cases | ✅ 600/600 |
| Filter combination checks | ✅ 275/275 |
| Existing automated tests | ✅ 90/90 |
| All 600 records through pagination | ✅ Passed |
| Mobile and desktop browser testing | ✅ Passed |
| Responsive layout checks at 18 widths | ✅ Passed |
| CSV loading failure and retry | ✅ Passed |
| Clipboard failure handling | ✅ Passed |
| Production build | ✅ Passed |

The production build also worked when served under a simulated deployment subdirectory, which is useful for GitHub Pages.

## 5. System architecture review

Our current architecture is appropriate for the assignment.

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and production builds |
| Papa Parse | CSV parsing |
| Damerau-Levenshtein | Spelling correction |
| WeakMap | Caching normalised company names |
| Radix UI | Accessible dropdowns |
| Vitest | Automated testing |

I recommend retaining the current client-side architecture. A backend, database, external search API or AI-powered search service would introduce unnecessary complexity for 600 static records.

### What's missing

We still need a professional `README.md` explaining:

- Project overview and features.
- Installation and execution instructions.
- Architecture and data flow.
- Search algorithm and ranking decisions.
- Why we chose client-side search.
- Testing methodology.
- Known limitations.
- How the architecture could scale to larger datasets.

This is an opportunity to demonstrate your architectural understanding.

---

## 6. FileSure submission readiness

These items are particularly important because FileSure explicitly states that submissions without AI conversations and a video will not be reviewed.

| Requirement | Current status |
|---|---|
| Functional application | ✅ Complete with improvements remaining |
| Production build | ✅ Passed |
| Publicly accessible live website | ⏳ Pending |
| Public GitHub repository | ⏳ Pending |
| Git repository initialisation | ⏳ Pending |
| Professional README | ⏳ Pending |
| `ai-chats` folder | ⏳ Pending |
| Original, unedited AI conversation exports | ⏳ Pending |
| Video demonstration | ⏳ Pending |
| Final submission | ⏳ Pending |

I confirmed that the current project directory has no Git repository, README or `ai-chats` folder.

**Important:** Preserve these original conversations. FileSure requires authentic chat exports, including your messages. Review them for sensitive personal information before publishing publicly, and contact FileSure if their unedited-export requirement creates a privacy concern.

## 7. How you are performing in AI steering

This is worth **35 marks**, the largest assessment category.

Your development process already demonstrates several things FileSure wants to see.

- You understood the requirements before coding.
- You implemented features incrementally.
- You requested explanations of technical decisions.
- You questioned the search behaviour.
- You identified confusing company statuses.
- You challenged the initial visual design.
- You requested independent testing and critical reviews.

You also have genuine examples of AI-generated implementation mistakes that you can discuss naturally during your demonstration.

| Problem | Engineering lesson |
|---|---|
| Abbreviation fallback missed companies | A successful search can still be incomplete. |
| Removing spaces produced 506 irrelevant matches | Normalisation can introduce false positives. |
| Repeated normalisation slowed tests | Caching reduces repeated computation. |
| Combined typos and missing spaces still fail | Features must be tested together. |

These are valuable experiences to understand and document in your own words.

---

## 8. My recommended roadmap before deployment

I suggest completing the remaining work in this order.

| Order | Task | Priority |
|---:|---|---|
| 1 | Fix combined fuzzy search and missing spaces | 🔴 Essential |
| 2 | Improve abbreviation and word-boundary matching | 🔴 Essential |
| 3 | Improve CIN validation while typing | 🟠 High |
| 4 | Improve accidental digit handling | 🟠 High |
| 5 | Add search highlighting and accessibility fixes | 🟠 High |
| 6 | Add sorting and navigation improvements | 🟡 Optional |
| 7 | Preserve search state in the URL | 🟡 Optional |
| 8 | Perform final regression testing | 🔴 Essential |
| 9 | Prepare README and GitHub repository | 🔴 Essential |
| 10 | Deploy and verify the public website | 🔴 Essential |
| 11 | Prepare AI chat exports and video | 🔴 Essential |

**My recommendation as your mentor:** Avoid another major visual redesign. The application already has a coherent visual identity. Our highest-value work now is improving search reliability, demonstrating sound engineering decisions and preparing a strong submission.

I would start with **combined spelling mistakes and missing spaces**, because that directly addresses FileSure's central search requirement and exposes a genuine limitation in our current algorithm.

---

## 74 · User · 2027-01-01 07:18:55 UTC

Now let's fix the combined fuzzy search and missing spaces issue. Users should find companies even if they make spelling mistakes and miss spaces in current or previous names. Prioritise exact matches, test the changes and explain how you implement it.

---

## 75 · Codex progress · 2027-01-01 07:19:00 UTC

I’ll reproduce the combined failures, then update the matcher and test it against all 600 current names and 90 former names. I’ll also check that exact matches stay first and unrelated companies stay out of the results.

---

## 76 · Codex progress · 2027-01-01 07:20:07 UTC

I confirmed the earlier result. Removing the first space and the third letter missed all 690 name records. I’ll let the typo matcher compare a joined query against consecutive words in each stored name, so the missing space won’t count as a spelling error.

---

## 77 · Codex progress · 2027-01-01 07:22:20 UTC

The original failure now passes for all 600 current names and 90 former names. `ManthanLogistcs` returns seven companies, and `EvrlineFoods` shows the current company with the matched former name. I’ll now check for extra results, ranking errors, and slower searches.

---

## 78 · Codex progress · 2027-01-01 07:23:55 UTC

Across 4,140 checks covering six combinations of typos and missing spaces, I found no missed records, extra companies, duplicate CINs, or incorrect former-name labels. I’ll now verify the result order, labels, and filters in the production build on desktop and phone layouts.

---

## 79 · Codex · 2027-01-01 07:24:48 UTC

Fixed combined fuzzy search and missing spaces for both **current and previous company names**.

[Open the updated application](http://127.0.0.1:5174/)

## 1. Before and after

| Search query | Before | After |
|---|---:|---:|
| `ManthanLogistcs` | 0 | 7 ✅ |
| `ChandkiaTextiles` | 0 | 5 ✅ |
| `EvrlineFoods` | 0 | 1 ✅ |
| `ManthnaLogistcs` | 0 | 7 ✅ |
| `LotusfieldHelthcarePvtLtd` | 0 | 3 ✅ |
| `ChandkiaTex` | 0 | 5 ✅ |

The application also preserves the matched former-name label.

## 2. How I implemented it

Previously, our fuzzy search compared individual words. This caused problems when users joined multiple words together.

Now, the algorithm can combine consecutive words from the registered company name before comparing them.

For example, imagine a user enters `ManthanLogistcs`.

```text
Registered name
Manthan Logistics Private Limited
              ↓
Combine consecutive words
ManthanLogistics
              ↓
Compare with user input
ManthanLogistcs
              ↓
One missing letter detected
              ↓
Return the matching companies
```

We continue using the **Damerau-Levenshtein algorithm**, which handles missing, additional, replaced and swapped letters.

Missing spaces do not consume the spelling-error allowance. The maximum spelling-error allowance remains two.

## 3. Search priority remains unchanged

1. Exact current-name matches.
2. Exact former-name matches.
3. Normalised matches.
4. Partial matches.
5. Fuzzy matches, including combined spelling and spacing mistakes.

CIN matching remains strict.

## 4. Testing results

| Verification | Result |
|---|---:|
| Current names with combined mistakes | 600/600 ✅ |
| Former names with combined mistakes | 90/90 ✅ |
| Six combined-error scenarios | 4,140/4,140 ✅ |
| Unexpected additional matches in those scenarios | 0 ✅ |
| Duplicate CINs in those scenarios | 0 ✅ |
| Automated tests | 107/107 ✅ |
| Desktop and mobile browser testing | Passed ✅ |
| Production build | Passed ✅ |

## 5. Performance improvement

I also optimised the algorithm so it stops comparing names once they exceed the permitted spelling-error limit. It reuses previous calculations to reduce unnecessary processing.

**For your handwritten notes**

> We extended fuzzy search to compare consecutive words as a single unit. This allows users to make spelling mistakes and omit spaces simultaneously while preserving exact-match priority.

The separate issues identified during our review, including incomplete abbreviations, accidental digits and unrelated word-boundary matches, remain for subsequent improvements.

---

## 80 · User · 2027-01-01 07:25:15 UTC

Now let's fix the incomplete and alternative abbreviations issue. Handle Pvt, Private Ltd, Pvt Limited and Ltd in both current and previous company names. Prioritise exact matches, test the changes and explain how you implement it.

---

## 81 · Codex progress · 2027-01-01 07:25:19 UTC

I’ll check which abbreviations currently lose results, then update matching for both current and former names. I’ll keep exact spellings first and test that `Ltd` still distinguishes `Limited` from `Private Limited`.

---

## 82 · Codex progress · 2027-01-01 07:26:38 UTC

I confirmed that `Manthan Logistics Pvt` drops to zero results while `Manthan Logistics Pvt Ltd` finds five. I also found a useful test case in `Aarohan Agro`, where two private companies and one `Limited` company share the same base name. I’ll use that group to check that the abbreviations stay distinct.

---

## 83 · Codex progress · 2027-01-01 07:29:50 UTC

The search now expands abbreviations at the end of a name and keeps the original spelling for ranking. I’ve also updated Search tips. I’m checking the full test suite and comparing results against every current and former name in the CSV.

---

## 84 · Codex · 2027-01-01 07:31:09 UTC

Implemented and tested all four abbreviation variations for both current and previous company names.

## 1. Search behaviour

| User searches | Understood as | Results |
|---|---|---:|
| Manthan Logistics Pvt | Private Limited | 5 |
| Manthan Logistics Pvt Ltd | Private Limited | 5 |
| Manthan Logistics Private Ltd | Private Limited | 5 |
| Manthan Logistics Pvt Limited | Private Limited | 5 |
| Manthan Logistics Ltd | Limited | 1 |
| Manthan Logistics Limited | Limited | 1 |

I deliberately kept `Limited` and `Private Limited` separate because companies with identical names can have different legal structures.

## 2. How I implemented it

We use a technique called **search normalisation**.

Before comparing names, the application converts equivalent abbreviations into a standard form.

```text
Pvt              ─┐
Pvt Ltd           │
Pvt. Ltd.         ├──► Private Limited
Private Ltd       │
Pvt Limited      ─┘

Ltd              ─┬──► Limited
Ltd.             ─┘
```

This happens for the user's query, current company names and previous company names. The original CSV remains unchanged.

The search also handles unfinished typing, missing spaces and spelling mistakes together.

For example, `LotusfieldHelthcarePrivateLtd` successfully finds all three relevant companies, including two through their previous names.

## 3. Search ranking

The application follows this priority order.

1. Exact current name
2. Exact previous name
3. Normalised current name
4. Normalised previous name
5. Partial matches
6. Fuzzy matches

Each company appears only once, identified by its CIN.

## 4. Testing results

| Test | Result |
|---|---|
| All 600 current names | ✅ Passed |
| All 90 previous names | ✅ Passed |
| 1,856 abbreviation checks | ✅ Passed |
| Complete automated test suite | ✅ 122/122 |
| Desktop and mobile browser checks | ✅ Passed |
| Production build | ✅ Passed |

I also updated **Search tips** to explain the supported abbreviations.

[Try the updated application](http://127.0.0.1:5174/)

**For your handwritten notes:** Normalisation makes equivalent spellings comparable. Fuzzy search handles genuine spelling mistakes. Keeping these operations separate prevents valid abbreviations from consuming the spelling-error allowance.

---

## 85 · User · 2027-01-01 07:31:28 UTC

Now let's critically review the entire application once again against FileSure's original assessment criteria. Test all the features and identify any remaining issues before deployment. Explain your findings first.

---

## 86 · Codex progress · 2027-01-01 07:31:30 UTC

I’ll review the app against FileSure’s rubric, run the automated tests, and try the production build on desktop and mobile. I’ll report what I find before changing any code.

---

## 87 · Codex progress · 2027-01-01 07:32:42 UTC

All 122 automated tests passed, and the production build uses the exact CSV you supplied. I’m now testing cases beyond the existing suite, including mistakes in different parts of a name, similar companies, and how the filters behave on narrow screens.

---

## 88 · Codex progress · 2027-01-01 07:34:54 UTC

I reproduced two search issues in the browser. A typo in `Pvt Ltd` can hide valid matches, and typing `Aaro` briefly brings in 55 companies matching `Agro`. I’ll check the remaining controls and verify that every displayed record matches the CSV.

---

## 89 · Codex · 2027-01-01 07:37:46 UTC

# FileSure — Final pre-deployment review

I reviewed the application against FileSure’s original assessment criteria, tested the production build, examined the search algorithm and checked the interface across five screen sizes.

**My verdict — the application is close to deployment-ready.** The core requirements are implemented successfully. However, I found several remaining search and usability issues worth addressing before submission.

I haven't changed any application code during this review.

---

## 1. Assessment against FileSure's criteria

| Assessment criterion | Weight | My assessment |
|---|---:|---|
| AI steering | 35 | Strong process so far |
| System architecture | 20 | Very good |
| Functionality | 20 | Good, with remaining edge cases |
| Presentation | 15 | Pending your demonstration |
| Design | 10 | Very good |

I would avoid predicting a numerical score because FileSure’s internal evaluation and competing submissions are unknown.

Your feature-by-feature development approach, repeated testing and critical reviews are particularly valuable for the AI steering component.

---

## 2. Complete testing report

### Search functionality

| Feature | Result |
|---|---|
| All 600 companies loaded correctly | ✅ Passed |
| All 600 CIN lookups | ✅ Passed |
| All 90 previous names | ✅ Passed |
| Case-insensitive search | ✅ Passed |
| Partial company names | ✅ Passed |
| Extra spaces | ✅ Passed |
| Missing spaces | ✅ Passed |
| Parentheses and hyphens | ✅ Passed |
| Standard abbreviations | ✅ Passed |
| Alternative abbreviations | ✅ Passed |
| Duplicate company names | ✅ Passed |
| Exact match prioritisation | ✅ Passed |
| Ordinary spelling mistakes | ✅ Passed |
| Spelling mistakes with missing spaces | ✅ Passed |
| Spelling mistakes inside abbreviations | ❌ Failed in some cases |
| Spelling mistakes with misplaced spaces | ❌ Failed in some cases |
| Irrelevant fuzzy results | ⚠️ Needs improvement |

### Filters and other features

| Feature | Result |
|---|---|
| Independent state filter | ✅ Passed |
| Independent status filter | ✅ Passed |
| Combined filters | ✅ Passed |
| Filters without search | ✅ Passed |
| Filters with fuzzy search | ✅ Passed |
| Clear filters preserving search | ✅ Passed |
| Empty searches | ✅ Passed |
| Special characters | ✅ Passed |
| Incorrect CIN handling | ✅ Passed |
| Very long queries | ✅ Passed |
| No-results messages | ✅ Passed |
| Table and card views | ✅ Passed |
| Pagination across all 600 records | ✅ Passed |
| Rows per page | ⚠️ Keyboard focus issue |
| Copy CIN and failure feedback | ✅ Passed with simulated clipboard |
| Search tips and status explanations | ✅ Passed |
| CSV loading failure and retry | ✅ Passed |
| Production build | ✅ Passed |

### Testing depth

I went beyond our existing automated tests.

| Verification | Result |
|---|---:|
| Existing automated tests | 122/122 passed |
| Distinct full-name searches | 481/481 passed |
| Abbreviation checks | 1,856/1,856 passed |
| Search and filter combinations | 440/440 passed |
| Single-letter edits within base company names, tested per record | 46,184/46,184 recovered |
| Records checked against the original CSV in desktop and mobile layouts | 600/600 passed |

The original CSV, application CSV and production CSV are identical.

---

# 3. Remaining issues

## 🔴 Issue 1 — Spelling mistakes inside abbreviations

**Priority — High**

This is the most important remaining search problem.

Consider `Lotusfield Healthcare`. There are three matching companies, including two matched through previous names.

| Search query | Expected | Actual |
|---|---:|---:|
| Lotusfield Healthcare Pvt Ltd | 3 | 3 ✅ |
| Lotusfield Healthcare Private Limited | 3 | 3 ✅ |
| Lotusfield Healthcare Ptv Ltd | 3 | 0 ❌ |
| Lotusfield Healthcare Pvt Ldt | 3 | 2 ❌ |
| Lotusfield Healthcare Private Limted | 3 | 1 ❌ |
| Lotusfield Healthcare Pvt Limted | 3 | 0 ❌ |

### Why does this happen?

Our application expands recognised abbreviations before applying fuzzy matching.

When someone enters `Ptv` instead of `Pvt`, the normalisation function fails to recognise the abbreviation. The fuzzy algorithm then compares different representations of the company ending.

I tested `Ptv Ltd` across the directory. It missed all 506 current private-company records and all 77 former private-company names in that test.

### Recommended solution

Introduce controlled spelling correction for company endings.

- Recognise common mistakes in `Pvt`, `Ltd`, `Private` and `Limited`.
- Keep exact matches first.
- Preserve the distinction between private and non-private companies.
- Require meaningful company-name text before attempting fuzzy suffix correction.

**I recommend fixing this before deployment.**

---

## 🔴 Issue 2 — Irrelevant fuzzy search results

**Priority — High**

This is a search relevance problem that our previous tests missed.

Imagine a user typing `Aarohan` character by character.

| Typed query | Results |
|---|---:|
| Aar | 19 |
| Aaro | 74 |
| Aaroh | 19 |
| Aarohan | 19 |

Why does the result count suddenly jump?

The fuzzy algorithm considers `Aaro` sufficiently similar to `Agro`. Consequently, 55 additional companies appear.

I found another example.

| Query | Direct matches | Additional fuzzy matches |
|---|---:|---:|
| Aaro | 19 | 55 |
| Indra | 33 | 49 |

The additional results for `Indra` come from companies containing `Infra`.

The application correctly places direct matches first and separates close matches, but the changing result count can still confuse users.

### Recommended solution

Make fuzzy search more conservative when a short query already has strong direct matches.

For example, typing `Aaro` should prioritise the 19 relevant companies without immediately introducing another 55 suggestions.

We should preserve fuzzy recovery when somebody genuinely misspells a company name.

---

## 🟠 Issue 3 — False matches caused by removing spaces

**Priority — Medium-high**

I discovered an interesting side effect of our missing-spaces implementation.

| Query | Actual results |
|---|---:|
| `telim` | 506 |
| `telimi` | 506 |
| `ate li` | 506 |

These queries match the letters within `Private Limited`.

```text
privaTE LIMited
     └────┘
      telim
```

Because our normalisation removes spaces, the search algorithm finds this accidental combination across two generic words.

### Recommended solution

Restrict accidental matches across generic company endings while continuing to support meaningful joined names such as `ManthanLogistics` and `ChandikaTextiles`.

---

## 🟠 Issue 4 — Misplaced spaces combined with spelling mistakes

**Priority — Medium**

We have already handled missing spaces very well. However, accidentally inserting a space inside a word can still cause problems when combined with a typo.

| Search query | Results |
|---|---:|
| Manthan Logistics | 7 ✅ |
| ManthanLogistcs | 7 ✅ |
| Manthan Lo gistics | 7 ✅ |
| Manthan Logist cs | 0 ❌ |
| Mn than Logistics | 0 ❌ |

The existing fuzzy algorithm can combine multiple stored words to match one typed word. It struggles in the opposite direction when a user splits one stored word into multiple fragments.

### Recommended solution

Add a controlled comparison using the compact company name when regular fuzzy matching fails.

We should test this carefully against unrelated queries to avoid introducing more false matches.

---

## 🟠 Issue 5 — Less common abbreviation formats

**Priority — Medium**

These additional formats currently have inconsistent behaviour.

| Search query | Expected | Actual |
|---|---:|---:|
| Manthan Logistics P.V.T. Ltd | 5 | 0 |
| Manthan Logistics Pvt. L.T.D. | 5 | 0 |
| Manthan Logistics (P) Ltd | 5 | 0 |
| Manthan Logistics P. Ltd. | 5 | 0 |

These formats are beyond the abbreviations we previously targeted. Supporting them would improve robustness, particularly for users entering company names in different formats.

---

# 4. UI/UX review

## Current desktop appearance

FileSure desktop production build (`1366-home.png`)

The desktop interface is in good shape.

- Clear visual hierarchy.
- Professional typography and spacing.
- Consistent purple branding.
- Readable company information.
- Distinct status badges.
- Well-positioned filters.
- Clear differentiation between companies with identical names.

I would keep the existing overall design.

## Current mobile appearance

FileSure mobile production build (`390-old.png`)

The mobile card layout successfully displays company names, former names, CINs, incorporation dates, states, capital and statuses.

I tested the production build at the following viewport widths.

| Screen width | Result |
|---|---|
| 1366px — Laptop | ✅ Passed |
| 1024px — Small laptop | ✅ Passed |
| 768px — Tablet | ✅ Passed |
| 390px — Smartphone | ✅ Passed |
| 320px — Small smartphone | ✅ Passed |

I found no page-level horizontal overflow at these widths. These were Chrome viewport simulations, so physical-device and Safari testing remain unverified.

### Remaining UX improvements

#### 🟠 Issue 6 — CIN validation appears too early

When a user starts typing a valid CIN, the application immediately displays an error.

CIN entry feedback (`390-cin-typing.png`)

I entered a complete valid CIN character by character. The application displayed the length warning during 19 intermediate stages.

This can make users feel they are doing something wrong while entering the number correctly.

**Recommended behaviour**

| Situation | Suggested feedback |
|---|---|
| User has entered seven characters | 7 of 21 characters entered |
| User submits an incomplete CIN | Check the CIN length |
| User enters an incorrectly formatted CIN | Check the CIN format |
| Valid CIN exists | Show exact company |
| Valid CIN is absent | No exact CIN match |

I recommend keeping CIN matching strict because guessing an incorrect company identifier could lead users to the wrong company.

#### 🟡 Issue 7 — Keyboard focus after changing page size

When someone changes the page size from 10 to 50, the application scrolls to the beginning of the results correctly.

However, keyboard focus remains on the dropdown at the bottom. Pressing Tab subsequently jumps the user back to the bottom of the results.

I reproduced this on desktop and mobile layouts.

The fix should move keyboard focus to the results heading after the dropdown closes.

#### 🟡 Issue 8 — Highlighting matching text

Currently, users have to visually locate the matching portion of a company name.

For example, a search for `Manthan` could display:

**Manthan** Logistics Private Limited  
**Manthan** Steels India Limited  
**Manthan** Electricals India Private Limited

Subtle highlighting would make scanning results easier.

This is an optional enhancement, especially useful for lawyers and business professionals comparing multiple records.

---

# 5. System architecture review — 20 points

Our current architecture is appropriate for this assignment.

```text
          Companies CSV
                ↓
      Parse and validate data
                ↓
         User search input
                ↓
         Input validation
                ↓
        Name normalisation
                ↓
      Exact and partial matching
                ↓
          Fuzzy matching
                ↓
          Result ranking
                ↓
       State and status filters
                ↓
             Pagination
                ↓
        Table or card display
```

### What we did well

- Search logic is separated from UI components.
- CSV loading includes data validation.
- Company names are cached after normalisation.
- Fuzzy matching has a controlled spelling-error allowance.
- Company identity is maintained through CINs.
- Filters preserve search ranking.
- TypeScript strict mode is enabled.
- Automated tests cover important functionality.

For 600 companies, client-side search is a sensible architectural decision. Adding a database, backend server or AI-powered search API would introduce unnecessary complexity for this assignment.

### One minor architectural inconsistency

CSV validation accepts any 21 alphanumeric characters as a CIN. The search function uses a stricter letter-and-digit pattern.

I confirmed with a synthetic malformed record that an invalid CIN can pass CSV validation and subsequently be rejected by search.

All 600 supplied CINs are currently searchable. This is a future data-quality risk.

I recommend sharing one consistent CIN validation function between the two modules.

---

# 6. AI steering review — 35 points

This is the highest-weighted part of FileSure's assessment.

Your development history already demonstrates several important skills.

- Understanding the requirements before implementation.
- Building features incrementally.
- Giving specific acceptance criteria.
- Requesting explanations.
- Testing previous implementations.
- Identifying weaknesses and requesting targeted corrections.
- Considering the end user's perspective.

The newly discovered abbreviation issue is also a useful real example of AI steering.

We previously implemented abbreviation handling and passed all 122 automated tests. Additional independent testing revealed that spelling mistakes inside abbreviations could still break the search.

That is exactly the kind of genuine problem discovery and verification that FileSure wants to understand.

Keep the original conversations and test evidence.

---

# 7. Submission readiness

FileSure requires four deliverables.

| Deliverable | Current status |
|---|---|
| Publicly accessible deployed website | ⏳ Pending verification |
| Public GitHub repository | ⏳ Pending verification |
| Complete, unedited AI conversations | ⏳ Export pending |
| Personal demonstration video | ⏳ Pending |

I also checked the local project directory. It currently lacks a README and an `ai-chats` folder.

Before submission, we should prepare:

- A professional README explaining setup, architecture and search decisions.
- The complete project source code.
- Original AI chat exports in Markdown format.
- A publicly accessible deployment.
- Your personal demonstration video, approximately five minutes long.

Remember that FileSure explicitly requires the original AI conversations and video for the project to be reviewed. They also expect you to speak naturally during the demonstration.

---

# 8. My recommended final development roadmap

I suggest completing the remaining work in this order.

| Order | Task | Priority |
|---|---|---|
| 1 | Fix spelling mistakes inside abbreviations | 🔴 High |
| 2 | Reduce irrelevant fuzzy results | 🔴 High |
| 3 | Prevent accidental matches across generic suffixes | 🟠 Medium-high |
| 4 | Handle misplaced spaces with spelling mistakes | 🟠 Medium |
| 5 | Support less common abbreviation formats | 🟠 Medium |
| 6 | Improve CIN typing feedback | 🟠 Medium |
| 7 | Fix pagination keyboard focus | 🟡 Low |
| 8 | Unify CIN validation | 🟡 Low |
| 9 | Add search highlighting | 🟡 Optional |
| 10 | Final regression testing | Essential |
| 11 | README, GitHub and deployment | Essential |
| 12 | AI chat exports and demonstration | Essential |

## My final recommendation as your mentor

We are reaching the point where additional features provide diminishing returns.

I would avoid introducing authentication, dashboards, company detail pages, dark mode or additional infrastructure. FileSure has given us a focused search problem, and search quality should remain our priority.

**Our next step should be fixing spelling mistakes inside company abbreviations.** It represents the largest remaining gap in the core functionality and directly relates to FileSure's assessment criteria.

---

## 90 · User · 2027-01-01 07:38:43 UTC

Now let's fix spelling mistakes inside company abbreviations like Ptv Ltd, Pvt Ldt and Private Limted in both current and previous company names. 

---

## 91 · Codex progress · 2027-01-01 07:38:46 UTC

I’ll reproduce the three misspellings on current and former names, then fix how search handles them. I’ll also check that correctly spelled names stay first and that `Limited` and `Private Limited` remain distinct.

---

## 92 · Codex progress · 2027-01-01 07:40:18 UTC

I confirmed that `Lotusfield Healthcare Ptv Ltd` returns zero results, `Pvt Ldt` returns two, and `Private Limted` returns one. All three should find the same three companies. I’ve added tests for those cases, plus checks that a misspelled ending on its own won’t return hundreds of companies.

---

## 93 · Codex progress · 2027-01-01 07:42:05 UTC

The three examples now find all three Lotusfield records, including both former names. All 132 tests passed, and I checked six misspelled endings against the CSV with no missing or extra records. I’ll verify the result labels, ordering, and filters in the production build.

---

## 94 · Codex · 2027-01-01 07:42:58 UTC

Implemented and tested spelling correction inside company abbreviations for both current and previous names.

## 1. Before vs after

| Search query | Before | After |
|---|---:|---:|
| Lotusfield Healthcare Ptv Ltd | 0 | 3 ✅ |
| Lotusfield Healthcare Pvt Ldt | 2 | 3 ✅ |
| Lotusfield Healthcare Private Limted | 1 | 3 ✅ |
| Lotusfield Healthcare Pvt Limted | 0 | 3 ✅ |
| Manthan Logistics Ptv Ltd | 0 | 5 ✅ |
| Everline Foods Private Limted | 0 | 1 ✅ |

## 2. How I implemented it

Previously, our normalisation recognised correctly spelled abbreviations. A spelling mistake could prevent that conversion.

The updated search uses our existing **Damerau–Levenshtein fuzzy matching algorithm** to compare equivalent company endings.

```text
Private Limited
Pvt Limited
Private Ltd
Pvt Ltd
```

For example, when someone searches `Ptv Ltd`, the algorithm recognises that swapping two adjacent letters produces `Pvt Ltd`.

This also supports combined mistakes such as `EvrlineFoodsPtvLtd`, which correctly finds the company formerly named Everline Foods Pvt Ltd.

## 3. Safeguards preserved

- Exact matches appear first.
- Current names receive priority when spelling scores are equal.
- Previous names retain their matching labels.
- `Limited` and `Private Limited` remain distinct.
- Misspelled abbreviations alone cannot trigger hundreds of suggestions.
- The existing two-error allowance applies across the entire name.

## 4. Testing results

| Verification | Result |
|---|---:|
| Automated tests | ✅ 132/132 |
| Misspelled abbreviation checks | ✅ 2,546/2,546 |
| Existing abbreviation checks | ✅ 1,856/1,856 |
| Search and filter combinations | ✅ 440/440 |
| Desktop and mobile browser testing | ✅ Passed |
| Production build | ✅ Passed |

[Try the updated application](http://127.0.0.1:5174/)

**For your handwritten notes:** We extended the existing fuzzy matching algorithm to compare equivalent legal endings while preserving the original company data and exact-match ranking.

The remaining issue of irrelevant fuzzy suggestions, such as `Aaro` returning additional `Agro` companies, is still pending.

---

## 95 · User · 2027-01-01 07:44:51 UTC

Now let's fix the irrelevant fuzzy search results issue. Queries like Aaro and Indra shouldn't return unrelated Agro and Infra companies. Preserve genuine spelling mistake handling, test the changes and explain how you implement it.

---

## 96 · Codex progress · 2027-01-01 07:44:54 UTC

I’ll check how `Aaro` and `Indra` pick up unrelated companies, then adjust the matching rule and test it against genuine typos in both current and former names.

---

## 97 · Codex progress · 2027-01-01 07:46:06 UTC

I reproduced both jumps. `Aaro` has 19 direct matches and picked up 55 more through `Agro`. `Indra` has 33 direct matches and picked up 49 through `Infra`. I’ll make typo correction a fallback for searches up to five characters, so genuine typos like `Argo` and `Inrfa` still work when there’s no direct match.

---

## 98 · Codex progress · 2027-01-01 07:47:57 UTC

All 138 automated tests passed, and the production build succeeded. One browser check had the wrong expected status for a former-name match. I verified that row against the CSV and will rerun the check with both statuses.

---

## 99 · Codex · 2027-01-01 07:48:27 UTC

Fixed the irrelevant fuzzy search results while preserving genuine spelling correction.

## 1. Before vs after

| Search query | Before | After |
|---|---:|---:|
| Aar | 19 | 19 ✅ |
| Aaro | 74 | 19 ✅ |
| Aaroh | 19 | 19 ✅ |
| Indr | 33 | 33 ✅ |
| Indra | 82 | 33 ✅ |
| Indray | 33 | 33 ✅ |

The result count now remains consistent as users type.

## 2. How I implemented it

Previously, the application performed direct and fuzzy matching simultaneously.

I've introduced a **two-stage search strategy**.

```text
         User enters a query
                  ↓
    Search current and former names
                  ↓
     Are there direct matches?
                  ↓
       Is the query ≤ 5 characters?
             /          \
           Yes           No
            ↓             ↓
     Show direct     Include relevant
     matches only    fuzzy suggestions
```

When there are no direct matches, fuzzy search still activates for eligible queries.

I chose five characters as the threshold because short queries are particularly vulnerable to accidental spelling similarities.

## 3. Genuine spelling mistakes still work

| User types | Intended word | Results |
|---|---|---:|
| Argo | Agro | 59 ✅ |
| Inrfa | Infra | 51 ✅ |
| Fods | Foods | 49 ✅ |
| Aarohna | Aarohan | 19 ✅ |
| Indrayni | Indrayani | 33 ✅ |
| EvrlineFoods | Everline Foods | 1 ✅ |

The existing Damerau–Levenshtein algorithm remains unchanged. We improved when the application uses it.

## 4. Testing results

| Verification | Result |
|---|---|
| Automated tests | ✅ 138/138 passed |
| 79 distinct short prefixes | ✅ Passed |
| 44 short typo queries without direct matches | ✅ Passed |
| Current and previous names | ✅ Passed |
| Combined filters | ✅ Passed |
| Desktop and mobile browser testing | ✅ Passed |
| Production build | ✅ Passed |

[Try the updated application](http://127.0.0.1:5174/)

**For your handwritten notes:** Short queries use fuzzy matching as a fallback. Longer queries retain ranked fuzzy suggestions. This improves search relevance and avoids unnecessary spelling comparisons.

The separate issue where `telim` accidentally matches `Private Limited` remains pending.

---

## 100 · User · 2027-01-01 11:07:45 UTC

No, let's fix the telom issue which is accidentally matching the private limited. Fix issues like this and provide how did you solve it? Explanation

---

## 101 · Codex progress · 2027-01-01 11:07:54 UTC

I’ll check both `telom` and `telim` against the directory, then fix the matching rule and verify that real company names still work with or without spaces.

---

## 102 · Codex progress · 2027-01-01 11:09:01 UTC

`telom` already returns zero results. I reproduced the bug with `telim` and `ate li`, which each returned 506 companies. Removing spaces turns `Private Limited` into `privatelimited`, so the search was treating letters across that word boundary as part of the company name. I’ll separate the legal ending from the part searched for ordinary fragments.

---

## 103 · Codex progress · 2027-01-01 11:10:31 UTC

The new rule removes the hundreds of false matches for `telim`, `ate li`, and `vtltd`. I also added a test with a fictional company that genuinely has `Telim` in its current or former name. That checks that the fix works by location in the name, without blocking a particular search term.

---

## 104 · Codex · 2027-01-01 11:12:31 UTC

Fixed the accidental matching issue for both current and previous company names.

## 1. What caused the problem?

Our search removes spaces to support queries like `ManthanLogistics`.

However, this also converted `Private Limited` into `privatelimited`.

```text
privaTE LIMited
     └────┘
      telim
```

Consequently, searching `telim` accidentally matched 506 companies.

I also checked `telom`, which was already returning zero results.

## 2. How I solved it

The search now separates the business name from its legal ending.

```text
Manthan Logistics Private Limited
└───────────────┘ └─────────────┘
  Business name     Legal ending
```

Three rules now apply.

- Partial searches can freely match within the business name.
- Searches extending into the legal ending must include the complete preceding business word.
- Explicit searches such as `Pvt Ltd`, `Private Limited` and `Ltd` remain supported.

A genuine company containing `Telim` in its name will still appear.

## 3. Before vs after

| Search query | Before | After |
|---|---:|---:|
| telim | 506 | 0 ✅ |
| telimi | 506 | 0 ✅ |
| ate li | 506 | 0 ✅ |
| e lim | 515 | 0 ✅ |
| vtltd | 35 | 0 ✅ |
| imite | 600 | 0 ✅ |
| iapri | 175 | 0 ✅ |
| spriv | 197 | 0 ✅ |

## 4. Existing functionality preserved

| Search query | Results |
|---|---:|
| ManthanLogistics | 7 ✅ |
| thanLogis | 7 ✅ |
| LogisticsPri | 25 ✅ |
| ManthanLogisticsPvtLtd | 5 ✅ |
| Pvt Ltd | 506 ✅ |
| Limited | 94 ✅ |

## 5. Testing results

- **153/153 automated tests passed.**
- All 600 current names and 90 previous names verified.
- 216 accidental abbreviation combinations tested successfully.
- Desktop and mobile browser checks passed.
- Production build passed.

[Try the updated application](http://127.0.0.1:5174/)

**For your handwritten notes:** Removing spaces improves search flexibility but can create accidental matches across word boundaries. We solved this by preserving the boundary between the business name and its legal ending, without hardcoding a list of prohibited search terms.

---

## 105 · User · 2027-01-01 11:13:17 UTC

Now let's fix the misplaced spaces combined with spelling mistakes issue in both current and previous company names. Preserve exact matches, test the changes and explain how you implement it.

---

## 106 · Codex progress · 2027-01-01 11:13:20 UTC

I’ll reproduce the misplaced-space examples on current and former names, then test a fix that keeps exact matches first and preserves the safeguards against unrelated results.

---

## 107 · Codex progress · 2027-01-01 11:14:47 UTC

I reproduced the misses with `Manthan Logist cs` and `Evr line Foods`. The search could join words from the directory, but it treated every space the user typed as a firm word boundary. I’m testing a second comparison that ignores misplaced spaces while keeping the existing spelling-error limit.

---

## 108 · Codex progress · 2027-01-01 11:16:50 UTC

The examples now return the expected companies in my local checks. I’ve added regression tests for current and former names, multiple misplaced spaces, exact-match ordering, and the two-error limit. I’m also checking performance because the extra comparison can add work on each keystroke.

---

## 109 · Codex progress · 2027-01-01 11:19:19 UTC

The wider tests caught a problem in my first approach. Joining everything could mix up `Limited` and `Private Limited`. I changed the retry to use the directory’s word boundaries and count spelling errors within each word. It recovered all 600 current names and 90 former names in a test that added an extra space and removed a letter from each name.

---

## 110 · Codex progress · 2027-01-01 11:20:35 UTC

All 163 automated tests passed, and the production build succeeded. I also tested 9,731 ways to split words in individual directory records with a letter missing. Every case recovered the intended record. I’ll recheck the final build in Chrome at desktop and phone widths.

---

## 111 · Codex · 2027-01-01 11:21:00 UTC

Fixed misplaced spaces combined with spelling mistakes in both current and previous company names.

## 1. Before vs after

| Search query | Before | After |
|---|---:|---:|
| Manthan Logist cs | 0 | 7 ✅ |
| Mn than Logistics | 0 | 7 ✅ |
| Man thna Logi stcs | 0 | 7 ✅ |
| Evr line Foods | 0 | 1 ✅ |
| Everli ne Fods Pvt Ltd | 0 | 1 ✅ |
| Lotus field Helthcare | 0 | 3 ✅ |

## 2. How I implemented it

Previously, our fuzzy search assumed that users placed spaces correctly.

For example, searching `Mn than Logistics` produced three separate words.

```text
User input       Mn | than | Logistics
Registered name  Manthan | Logistics
```

The algorithm struggled to compare them because the word boundaries were different.

I added a fallback matching algorithm that uses the registered company's word boundaries to reconstruct the query.

```text
User input       Mn than Logistics
Remove spaces    MnthanLogistics
Reconstruct      Mnthan | Logistics
Correct typo     Manthan | Logistics
Result           7 matching companies
```

The existing Damerau–Levenshtein algorithm handles the spelling correction. Misplaced spaces consume no spelling-error allowance.

## 3. Safeguards preserved

- Exact matches appear first.
- Current and previous name matching still works.
- The maximum spelling-error allowance remains two.
- Generic company endings cannot independently trigger fuzzy suggestions.
- Incorrect CINs remain strictly rejected.
- The fallback runs only when ordinary fuzzy and partial matching find nothing.

## 4. Testing results

| Verification | Result |
|---|---|
| Automated tests | ✅ 163/163 |
| Current names with controlled mistakes | ✅ 600/600 |
| Previous names with controlled mistakes | ✅ 90/90 |
| Individual misplaced-space test cases | ✅ 9,731/9,731 |
| Desktop and mobile browser checks | ✅ Passed |
| Production build | ✅ Passed |

[Try the updated application](http://127.0.0.1:5174/)

**For your handwritten notes:** We solved misplaced spaces by allowing the registered company name to determine word boundaries during fallback matching. This preserves exact-match priority while recovering genuine spelling mistakes.

---

## 112 · User · 2027-01-01 11:22:53 UTC

Now let's handle less common abbreviation formats like P.V.T. Ltd, Pvt. L.T.D., (P) Ltd and P. Ltd. in both current and previous company names. Preserve exact matches, test the changes and explain how you implement it. i hope after this we can finally start deploying it 

---

## 113 · Codex progress · 2027-01-01 11:22:56 UTC

I’ll check how all four formats behave on current and former names, then update the search and run the full test suite. I’ll also verify the production build before we move on to deployment.

---

## 114 · Codex progress · 2027-01-01 11:24:19 UTC

I found that `(P) Ltd` could return a plain `Limited` company, and dotted initials could miss current names. I’m adding a rule that treats a single `P` as “Private” only when it stands alone before the legal ending. That protects names like `Deep Ltd`.

---

## 115 · Codex progress · 2027-01-01 11:26:15 UTC

All 175 automated tests passed, along with 2,332 checks against the CSV. I also caught and fixed a case where `Deep Ltd` and `Dee (P) Ltd` collapsed to the same letters. I’ll verify the built site on desktop and mobile and package the files for deployment.

---

## 116 · Codex · 2027-01-01 11:26:53 UTC

Implemented all four abbreviation formats successfully. **We're ready to move to deployment.**

## 1. Search behaviour

| Search query | Results |
|---|---:|
| Manthan Logistics P.V.T. Ltd | 5 ✅ |
| Manthan Logistics Pvt. L.T.D. | 5 ✅ |
| Manthan Logistics (P) Ltd | 5 ✅ |
| Manthan Logistics P. Ltd. | 5 ✅ |
| Everline Foods (P) Ltd | 1 ✅ |
| Lotusfield Healthcare P.V.T. Ltd | 3 ✅ |

Previous company names are also supported, with their original names displayed.

## 2. How I implemented it

I extended our existing normalisation algorithm to recognise additional legal endings.

```text
P.V.T. Ltd       ─┐
Pvt. L.T.D.       │
(P) Ltd           ├──► Private Limited
P. Ltd.           │
P.V.T. L.T.D.    ─┘
```

The algorithm preserves the original spelling for exact-match ranking.

I also identified and fixed a subtle problem where `Deep Ltd` and `Dee (P) Ltd` could produce identical letters after removing punctuation and spaces. The search now distinguishes their legal forms.

I've updated Search tips accordingly.

## 3. Final testing results

| Verification | Result |
|---|---|
| Automated tests | ✅ 175/175 |
| New abbreviation checks | ✅ 2,332/2,332 |
| Exact-match prioritisation | ✅ Passed |
| Previous company names | ✅ Passed |
| Desktop and mobile browser testing | ✅ Passed |
| Production build | ✅ Passed |

## 4. Deployment readiness

I've also prepared and verified the production deployment package.

- [Preview the application locally](http://127.0.0.1:5174/)
- Download the deployment ZIP (`FileSure-deploy.zip`)

The application has not been published publicly yet.

### Our next steps

1. Create a professional README.
2. Create the public GitHub repository.
3. Deploy the application using Vercel.
4. Verify the public website.
5. Export the original AI conversations.
6. Prepare your personal demonstration video.

**My recommendation is to freeze feature development now.** We have addressed the major search issues. The remaining minor UX improvements can be handled during final verification.

Let's move towards deployment.

---

## 117 · User · 2027-01-01 11:27:29 UTC

I am unable to see the preview

---

## 118 · Codex progress · 2027-01-01 11:27:32 UTC

I’ll check whether the local preview is running and open it in the browser so I can verify what you’re seeing.

---

## 119 · Codex progress · 2027-01-01 11:28:20 UTC

The original preview timed out, so I started the tested build at [http://127.0.0.1:4173/](http://127.0.0.1:4173/). I’ll use the computer-use skill to verify that the page and company data load in your browser.

---

## 120 · Codex progress · 2027-01-01 11:28:44 UTC

::browser-complete{title="Opened the working FileSure preview"}

---

## 121 · Codex · 2027-01-01 11:28:46 UTC

The preview is working now! I’ve opened it and verified that all 600 companies load correctly.

**[Open the FileSure preview](http://127.0.0.1:4173/)**

The previous preview server had stopped responding, so I started a fresh one.

---

## 122 · User · 2027-01-01 11:29:40 UTC

Now let's start with the deployment process. First, let's create a professional README for our project, then push it to GitHub and deploy it on Vercel. Guide me step by step.

---

## 123 · Codex progress · 2027-01-01 11:29:43 UTC

I’ll write the README first, then check GitHub and Vercel access, publish the project, and verify the live site. I’ll use the deploy-with-vercel skill and explain each step as we go.

---

## 124 · Codex progress · 2027-01-01 11:30:04 UTC

I’ll use the plugin-management skill to check for Vercel access. I’ll keep the public repository limited to the app, tests, sample data, and README. Your study notes and chat history will stay outside the upload.

---

## 125 · Codex progress · 2027-01-01 11:30:57 UTC

**Step 1 is complete.** The [README](../README.md) covers setup, search examples, ranking, tests, and deployment. GitHub is connected as `Ranbeerkamlapure`. The Vercel connector isn’t installed, so I’ll offer the connection here while I prepare the GitHub push.

---

## 126 · Codex progress · 2027-01-01 11:31:19 UTC

**Step 2 is underway.** I staged 30 project files and used your GitHub no-reply address for the commit. The GitHub connector can’t create a repository, so I’ll use GitHub’s API with your existing Git sign-in to create `Ranbeerkamlapure/filesure-search` as a public repository.

---

## 127 · Codex progress · 2027-01-01 11:32:38 UTC

**Step 2 is complete.** The [public GitHub repository](https://github.com/Ranbeerkamlapure/filesure-search) is up, and its `main` branch matches the local commit. All 175 tests and the production build passed. For **Step 3**, I’ll open Vercel’s GitHub import page because the connector is still unavailable.

---

## 128 · Codex · 2027-01-01 11:34:48 UTC

We've completed the first two deployment steps successfully.

## Step 1 — Professional README ✅

The [README](https://github.com/Ranbeerkamlapure/filesure-search#readme) includes project features, architecture, search algorithms, installation instructions, testing and deployment guidance.

## Step 2 — GitHub ✅

**[View your public GitHub repository](https://github.com/Ranbeerkamlapure/filesure-search)**

- All 30 project files uploaded.
- All 175 automated tests passed.
- Production build successful.
- AI chats and personal notes excluded for now.

## Step 3 — Vercel deployment ⏳

I've opened the Vercel authentication page. You need to complete the sign-in personally.

1. Sign in to GitHub using your `Ranbeerkamlapure` account.
2. Authorize Vercel if prompted.
3. Return here and tell me **“I'm logged in.”**

I'll then configure the deployment, publish the website and verify that anyone can access it without signing in.

Your application is ready for deployment.

---

## 129 · User · 2027-01-01 11:41:25 UTC

I'm logged in. Now let's deploy the project on Vercel.

---

## 130 · Codex progress · 2027-01-01 11:41:29 UTC

I’ll check the Vercel sign-in, deploy the `main` branch, and verify that the public link works without a login.

---

## 131 · Codex · 2027-01-01 11:42:24 UTC

GitHub sign-in succeeded. Vercel now requires two-factor authentication.

1. Open your authenticator app.
2. Enter the six-digit Vercel code in the browser.
3. Click **Verify Code**.

Once verified, reply **“Done”** and I'll continue the deployment. Please don't share the code in chat.

---

## 132 · User · 2027-01-01 11:43:05 UTC

> authenticator app.

which app?

---

## 133 · Codex · 2027-01-01 11:43:09 UTC

> authenticator app.

Check your phone for any of these apps:

- **Google Authenticator**
- **Microsoft Authenticator**
- **Authy**

Open the app and look for an entry named **Vercel** containing a six-digit code that changes every 30 seconds.

If you don't remember setting up any authenticator app, click **Use another method** on the Vercel verification screen and tell me what options appear.

---

## 134 · User · 2027-01-01 11:44:37 UTC

ok done lets move to the next step

---

## 135 · Codex progress · 2027-01-01 11:44:40 UTC

I’ll check where Vercel landed after verification, confirm the build settings, and start the deployment.

---

## 136 · Codex progress · 2027-01-01 11:45:53 UTC

Vercel is [building the deployment](https://vercel.com/ranbeerkamlapure/filesure-search/DdsW1CXBLMRmwvpmpeCPJJBAiBgR) on your Hobby plan. It detected Vite and picked up the correct commit from `main`. I’ll check the public URL and test a few searches once it’s ready.

---

## 137 · Codex progress · 2027-01-01 11:46:25 UTC

::browser-complete{title="Deployed and tested FileSure search"}

---

## 138 · Codex progress · 2027-01-01 11:46:37 UTC

The [live site](https://filesure-search-nu.vercel.app/) and its CSV both opened without signing in. The deployed dataset matches the local file byte for byte. I’ll add the verified link to the README and check that the GitHub push leaves production working.

---

## 139 · Codex progress · 2027-01-01 11:47:37 UTC

::browser-complete{title="Verified automatic production deployment"}

---

## 140 · Codex · 2027-01-01 11:47:43 UTC

## 🎉 Your project is live!

**[Open FileSure Company Search](https://filesure-search-nu.vercel.app/)**

### Deployment status

| Task | Status |
|---|---|
| Professional README | ✅ Completed |
| Public GitHub repository | ✅ Published |
| All 175 automated tests | ✅ Passed |
| Vercel production deployment | ✅ Successful |
| Public access without login | ✅ Verified |
| All 600 companies loading | ✅ Verified |
| Live search functionality | ✅ Verified |
| Automatic deployment from GitHub | ✅ Working |

### Your submission links

- **Live website** — [filesure-search-nu.vercel.app](https://filesure-search-nu.vercel.app/)
- **GitHub** — [Ranbeerkamlapure/filesure-search](https://github.com/Ranbeerkamlapure/filesure-search)
- **Vercel dashboard** — [Manage deployment](https://vercel.com/ranbeerkamlapure/filesure-search)

I used Vercel's free Hobby plan and added the live website link to your README.

From now on, every push to your GitHub `main` branch will automatically trigger a new deployment.

### What's left before submission?

According to FileSure's assessment requirements, we have two remaining deliverables.

- [ ] Export the complete, unedited AI conversations into the `ai-chats` folder.
- [ ] Record your five-minute project demonstration video.

**The development and deployment phase is complete.** Our next step should be preparing the AI chat exports.

---

## 141 · User · 2027-01-01 11:57:09 UTC

Now let's export all our AI chats as Markdown files and add them to the ai-chats folder in our GitHub repository as per FileSure's instructions. Guide me step by step.

---

## 142 · Codex progress · 2027-01-01 11:57:14 UTC

I’ll look for the original project transcripts, check that your messages are complete, and inspect the Markdown for private information before anything goes into the public repository.

---

## 143 · Codex progress · 2027-01-01 11:58:15 UTC

I found two original Codex sessions covering planning, implementation, testing, and deployment. Some attachment links contain local Windows paths and a WhatsApp folder identifier. I’ll preserve the message text and use filenames for those references so the public files don’t expose private paths.

---

## 144 · Codex progress · 2027-01-01 11:59:17 UTC

The export contains 34 user messages across two sessions, including the attachment-only first message. I also found a separate FileSure application questionnaire and left it out because it predates the project work. I’ll verify both Markdown files against the source messages before pushing.
