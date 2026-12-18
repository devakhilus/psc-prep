# Kerala PSC Exam Platform — Database Design and Question Bank Format

This document is a build guide for a developer using **Laravel 11 + Livewire 3 + MySQL**.
It covers the full database design, the answer rules for each question type, and the CSV format for the question bank.

---

## 1. Main decisions

1. **One database, MySQL 8.** Set the database and all text columns to `utf8mb4` / `utf8mb4_unicode_ci` so Malayalam text and Malayalam search work correctly.
2. **Bilingual fields.** Store Malayalam and English in two columns on the same row (`*_ml`, `*_en`). Malayalam is required. English is optional. The app shows the user's preferred language and falls back to Malayalam if English is empty.
3. **Four question types.** `single_choice`, `multiple_choice`, `true_false`, `numeric`.
   - "Which is not correct", "odd one out", assertion-reason and match-the-following questions are all stored as `single_choice`. For match-the-following, the pairs are written in the question text and the four options are the four answer combinations. This keeps scoring simple and reliable.
4. **One row per question in the import file.** Options A–E are columns on that row. This is easy for a non-developer to fill in Excel.
5. **Score is stored, not recalculated on read.** Save the result totals on the attempt row when the test is submitted.

---

## 2. Tables and relationships

| Table | Purpose |
|---|---|
| `users` | Students and admins |
| `exam_categories` | Exam names, e.g. LDC, Degree Level Preliminary |
| `subjects` | Subject names, e.g. Maths, Kerala GK |
| `exam_category_subject` | Which subjects belong to which exams |
| `topics` | Sub-topics inside a subject (tree with `parent_id`) |
| `exam_papers` | Previous year papers, e.g. "Lakshya Kerala — Problems on Age Part II" |
| `questions` | The question text, type and explanation |
| `question_options` | Options A–E for choice questions |
| `question_exam_category` | Which exams a question belongs to |
| `question_exam_paper` | Which paper a previous year question came from |
| `tests` | A named test: practice, mock or previous year |
| `test_question` | Questions inside a test, in order |
| `test_attempts` | One row each time a user starts a test |
| `attempt_answers` | The user's answer for each question in an attempt |
| `bookmarks` | Questions saved by a user |
| `question_reports` | User reports of a wrong question or typo |

Relationship summary:

- Exam category **many-to-many** subjects.
- Subject **one-to-many** topics. Topic can have a parent topic.
- Question **belongs to** one subject, one topic (optional), **many-to-many** exam categories, **many-to-many** exam papers.
- Question **has many** options (choice types only).
- Test **belongs to** one exam category, **many-to-many** questions.
- User **has many** attempts. Attempt **has many** attempt answers. Attempt answer **belongs to** one question.

---

## 3. Table definitions

Use Laravel migrations. "Nullable" means the column may be empty. Every table has `created_at` and `updated_at`.

### 3.1 `users` (Laravel default table plus two columns)

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| name | varchar(100) | |
| email | varchar(150), unique | |
| password | varchar(255) | hashed |
| role | enum('admin','student') | default `student` |
| preferred_language | enum('ml','en') | default `ml` |

### 3.2 `exam_categories`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| name_ml | varchar(150) | required |
| name_en | varchar(150) | nullable |
| slug | varchar(150), unique | lowercase, e.g. `ldc` |
| description | text | nullable |
| sort_order | smallint | default 0 |
| is_active | boolean | default true |

### 3.3 `subjects`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| name_ml | varchar(150) | required |
| name_en | varchar(150) | nullable |
| slug | varchar(150), unique | e.g. `maths`, `kerala-gk` |
| sort_order | smallint | default 0 |
| is_active | boolean | default true |

### 3.4 `exam_category_subject`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| exam_category_id | bigint, FK → exam_categories.id | cascade delete |
| subject_id | bigint, FK → subjects.id | cascade delete |
| | | unique pair of both columns |

### 3.5 `topics`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| subject_id | bigint, FK → subjects.id | cascade delete |
| parent_id | bigint, FK → topics.id | nullable, null on delete |
| name_ml | varchar(150) | required |
| name_en | varchar(150) | nullable |
| slug | varchar(150) | unique per subject |
| sort_order | smallint | default 0 |
| is_active | boolean | default true |

### 3.6 `exam_papers`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| exam_category_id | bigint, FK → exam_categories.id | nullable, null on delete |
| title_ml | varchar(200) | required |
| title_en | varchar(200) | nullable |
| year | smallint | nullable |
| source | varchar(150) | nullable, e.g. `Lakshya Kerala` |
| is_active | boolean | default true |

### 3.7 `questions`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| subject_id | bigint, FK → subjects.id | restrict delete |
| topic_id | bigint, FK → topics.id | nullable, null on delete |
| question_type | enum('single_choice','multiple_choice','true_false','numeric') | required |
| question_text_ml | text | required |
| question_text_en | text | nullable |
| explanation_ml | text | nullable |
| explanation_en | text | nullable |
| difficulty | enum('easy','medium','hard') | default `medium` |
| numeric_answer | decimal(12,3) | nullable, only for `numeric` |
| numeric_tolerance | decimal(12,3) | default 0, only for `numeric` |
| source | varchar(150) | nullable, e.g. `Lakshya Kerala` |
| source_year | smallint | nullable |
| source_question_no | smallint | nullable |
| is_active | boolean | default true |
| created_by | bigint, FK → users.id | nullable, null on delete |

Indexes: `subject_id`, `topic_id`, `question_type`, `is_active`.
Add `deleted_at` (soft delete) so removed questions stay linked to old attempts.

Rules to enforce in the app (not only in the database):

- `numeric` questions have no options. `numeric_answer` is required.
- `single_choice` and `true_false` have exactly one correct option.
- `multiple_choice` has at least two correct options.
- Option labels are `A` to `E`. The same label can appear only once in a question.

### 3.8 `question_options`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| question_id | bigint, FK → questions.id | cascade delete |
| option_label | char(1) | `A` to `E` |
| option_text_ml | text | required |
| option_text_en | text | nullable |
| is_correct | boolean | default false |
| sort_order | tinyint | 1–5 |

Unique pair: (`question_id`, `option_label`).

For `true_false`, the importer creates two options: `A` = ശരി / True, `B` = തെറ്റ് / False.

### 3.9 `question_exam_category`

| Column | Type | Notes |
|---|---|---|
| question_id | bigint, FK → questions.id | cascade delete |
| exam_category_id | bigint, FK → exam_categories.id | cascade delete |

Primary key: (`question_id`, `exam_category_id`).

### 3.10 `question_exam_paper`

| Column | Type | Notes |
|---|---|---|
| question_id | bigint, FK → questions.id | cascade delete |
| exam_paper_id | bigint, FK → exam_papers.id | cascade delete |
| question_no | smallint | nullable, number in the original paper |

Primary key: (`question_id`, `exam_paper_id`).

### 3.11 `tests`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| title_ml | varchar(200) | required |
| title_en | varchar(200) | nullable |
| exam_category_id | bigint, FK → exam_categories.id | nullable, null on delete |
| test_type | enum('practice','mock','previous_year') | default `mock` |
| duration_minutes | smallint | default 60; 0 means no timer |
| marks_per_question | decimal(4,2) | default 1.00 |
| negative_mark | decimal(4,2) | default 0.00, e.g. 0.33 |
| shuffle_questions | boolean | default false |
| is_active | boolean | default true |

### 3.12 `test_question`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| test_id | bigint, FK → tests.id | cascade delete |
| question_id | bigint, FK → questions.id | cascade delete |
| question_no | smallint | order in the test |

Unique pair: (`test_id`, `question_id`).

### 3.13 `test_attempts`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| user_id | bigint, FK → users.id | cascade delete |
| test_id | bigint, FK → tests.id | nullable, null on delete; empty for custom practice |
| mode | enum('practice','mock','custom') | required |
| status | enum('in_progress','submitted','abandoned') | default `in_progress` |
| started_at | datetime | required |
| submitted_at | datetime | nullable |
| duration_seconds | integer | nullable |
| total_questions | smallint | default 0 |
| attempted | smallint | default 0 |
| correct | smallint | default 0 |
| wrong | smallint | default 0 |
| skipped | smallint | default 0 |
| score | decimal(7,2) | default 0; may be negative |
| percentage | decimal(5,2) | default 0 |

Index: (`user_id`, `submitted_at`).

### 3.14 `attempt_answers`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| attempt_id | bigint, FK → test_attempts.id | cascade delete |
| question_id | bigint, FK → questions.id | restrict delete |
| selected_labels | json | nullable, e.g. `["B"]` or `["A","C"]` |
| answer_text | varchar(100) | nullable, number typed by the user |
| is_correct | boolean | nullable; null means skipped / not graded yet |
| marks_awarded | decimal(4,2) | default 0 |
| time_spent_seconds | integer | nullable |

Unique pair: (`attempt_id`, `question_id`).

Only the user's answer is stored. The correct answer always stays in `question_options` / `questions`, so the user cannot see it before submitting.

### 3.15 `bookmarks`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| user_id | bigint, FK → users.id | cascade delete |
| question_id | bigint, FK → questions.id | cascade delete |

Unique pair: (`user_id`, `question_id`).

### 3.16 `question_reports`

| Column | Type | Notes |
|---|---|---|
| id | bigint, PK | |
| user_id | bigint, FK → users.id | cascade delete |
| question_id | bigint, FK → questions.id | cascade delete |
| message | text | required |
| status | enum('open','fixed','ignored') | default `open` |

---

## 4. Answer rules per question type

| Type | What the user picks | Correct when | Marks |
|---|---|---|---|
| `single_choice` | One label | The picked label has `is_correct = true` | Full or 0 |
| `true_false` | One label (A = True, B = False) | Same as `single_choice` | Full or 0 |
| `multiple_choice` | One or more labels | The set of picked labels equals the full set of correct labels | Full or 0. No partial marks by default |
| `numeric` | A number | `abs(user_answer − numeric_answer) <= numeric_tolerance` | Full or 0 |

Negative marking:

- `practice` mode: no negative mark. The explanation shows right after each answer.
- `mock` and `previous_year`: a wrong answer subtracts `tests.negative_mark`. A skipped question gets 0.
- `percentage = score / (total_questions × marks_per_question) × 100`. Keep `score` as it is, even if it is negative, but show 0% as the floor.

---

## 5. Question bank import format (CSV)

One row is one question. Save the file as **CSV UTF-8** (in Excel: "CSV UTF-8 (Comma delimited)"). This keeps Malayalam text correct. Put quotes around any text that contains a comma or a line break.

### 5.1 Columns (in this exact order)

| # | Column | Required | Allowed values / notes |
|---|---|---|---|
| 1 | `question_type` | Yes | `single_choice`, `multiple_choice`, `true_false`, `numeric` |
| 2 | `subject_slug` | Yes | Must match `subjects.slug`, e.g. `maths` |
| 3 | `topic_slug` | No | Must match `topics.slug` inside that subject |
| 4 | `exam_categories` | No | Slugs joined by `;`, e.g. `ldc;degree-level`. Unknown slugs → row error |
| 5 | `difficulty` | No | `easy`, `medium`, `hard`. Empty means `medium` |
| 6 | `question_ml` | Yes | Malayalam question text |
| 7 | `question_en` | No | English question text |
| 8 | `explanation_ml` | No | Malayalam explanation shown after the test |
| 9 | `explanation_en` | No | English explanation |
| 10–19 | `option_a_ml` … `option_e_en` | Yes for choice types | Five options, each with a `_ml` and `_en` column. At least A–D must be filled. Leave `_en` empty if not ready. Leave all option columns empty for `numeric` |
| 20 | `correct_answers` | Yes for choice types | `B` for single answer. `A;C` (semicolon, no spaces) for multiple answers. `A` or `B` for `true_false`. Empty for `numeric` |
| 21 | `numeric_answer` | Yes for `numeric` | A number, e.g. `40` or `12.5` |
| 22 | `numeric_tolerance` | No | Default `0` |
| 23 | `source` | No | e.g. `Lakshya Kerala` |
| 24 | `source_year` | No | e.g. `2024` |
| 25 | `source_question_no` | No | Question number in the source paper, e.g. `5` |

Full header line:

```csv
question_type,subject_slug,topic_slug,exam_categories,difficulty,question_ml,question_en,explanation_ml,explanation_en,option_a_ml,option_a_en,option_b_ml,option_b_en,option_c_ml,option_c_en,option_d_ml,option_d_en,option_e_ml,option_e_en,correct_answers,numeric_answer,numeric_tolerance,source,source_year,source_question_no
```

### 5.2 Notes for people who fill the sheet

- Do not add, remove or rename columns. Keep the header row.
- Do not use new lines inside a cell. Write the whole question in one line.
- For match-the-following, write the pairs at the top of `question_ml`, then put the four answer combinations in options A–D. Use `single_choice`.
- For "which is not correct" and "odd one out", use `single_choice`.
- Use Malayalam digits or English digits in numbers freely. The app shows both.
- One row = one question = one answer. If a question has two parts, split it into two rows.

### 5.3 Example rows

1. Single choice — age problem (from your `age.txt`, Q1):

```csv
single_choice,maths,problems-on-age,ldc,medium,ഒരു പിതാവിന്റെ ഇപ്പോഴത്തെ പ്രായം മകന്റെ പ്രായത്തിന്റെ ഇരട്ടിയാണ്. 10 വർഷം മുൻപ് പിതാവിന്റെ പ്രായം മകന്റെ പ്രായത്തിന്റെ മൂന്നിരട്ടിയായിരുന്നു. പിതാവിന്റെ ഇപ്പോഴത്തെ പ്രായം എത്ര?,A father's present age is twice his son's age. Ten years ago the father's age was three times the son's age. What is the father's present age?,"മകന്റെ പ്രായം x ആയാൽ പിതാവിന്റെ പ്രായം 2x. 10 വർഷം മുൻപ്: 2x − 10 = 3(x − 10), അതായത് x = 20. പിതാവിന്റെ പ്രായം = 2 × 20 = 40.","Let the son's age be x, so the father's age is 2x. Ten years ago: 2x - 10 = 3(x - 10), so x = 20. Father's age = 2 × 20 = 40.",30,30,35,35,40,40,45,45,,,C,,,Lakshya Kerala,2024,1
```

2. Multiple choice — Kerala districts:

```csv
multiple_choice,indian-geography,,ldc,easy,ഇനിപ്പറയുന്നവയിൽ കേരളത്തിലെ ജില്ലകൾ ഏവ?,Which of the following are districts of Kerala?,"കോഴിക്കോട്, കണ്ണൂർ, കോട്ടയം എന്നിവ കേരളത്തിലെ ജില്ലകളാണ്. കോയമ്പത്തൂർ തമിഴ്‌നാട്ടിലാണ്.","Kozhikode, Kannur and Kottayam are districts of Kerala. Coimbatore is in Tamil Nadu.",കോട്ടയം,Kottayam,കണ്ണൂർ,Kannur,കോയമ്പത്തൂർ,Coimbatore,കോഴിക്കോട്,Kozhikode,,,A;B;D,,,,,
```

3. True / false — the importer creates the two options A = ശരി/True and B = തെറ്റ്/False:

```csv
true_false,indian-polity,,ldc,medium,ഇന്ത്യൻ ഭരണഘടനയുടെ അടിസ്ഥാന അവകാശങ്ങൾ ഭരണഘടനയുടെ മൂന്നാം ഭാഗത്തിലാണ്.,Fundamental Rights are in Part III of the Indian Constitution.,ഭാഗം III (അനുച്ഛേദം 12–35) അടിസ്ഥാന അവകാശങ്ങളെക്കുറിച്ചാണ്.,Part III (Articles 12-35) deals with Fundamental Rights.,,,,,,,,,,,A,,,,,
```

4. Numeric — age problem (from your `age.txt`, Q17):

```csv
numeric,maths,problems-on-age,ldc,medium,24 വർഷം മുൻപ് പിതാവിന്റെ പ്രായം മകന്റെ പ്രായത്തിന്റെ ആറിരട്ടിയായിരുന്നു. ഇപ്പോൾ അത് രണ്ടിരട്ടിയാണ്. പിതാവിന്റെ ഇപ്പോഴത്തെ പ്രായം എത്ര?,Twenty-four years ago the father's age was six times the son's age. Now it is two times. What is the father's present age?,മകന്റെ ഇപ്പോഴത്തെ പ്രായം x ആണെങ്കിൽ പിതാവിന്റെ പ്രായം 2x. 24 വർഷം മുൻപ്: 2x − 24 = 6(x − 24) → x = 30. പിതാവിന്റെ പ്രായം = 2 × 30 = 60.,"Let the son's age be x, so the father's age is 2x. 24 years ago: 2x - 24 = 6(x - 24), so x = 30. Father's age = 2 × 30 = 60.",,,,,,,,,,,,60,0,Lakshya Kerala,2024,17
```

### 5.4 Import flow in the admin area

1. Admin uploads the CSV file.
2. App checks the header row is exactly the 25 columns above.
3. App validates each row (see section 6) and shows a preview: new rows, rows with errors, and the error reason per row.
4. Admin clicks **Import**. App saves in one database transaction:
   - one `questions` row,
   - option rows (choice types only; `true_false` creates A = ശരി/True, B = തെറ്റ്/False),
   - links to exam categories.
5. If any row has an error, do not save that row. Save the other valid rows and show the failed rows with their line numbers in a report the admin can download.
6. Optional: add a **Download sample CSV** button that exports the header and the example rows.

Import must be repeatable in order: exam categories → subjects → topics → papers → questions.

### 5.5 Seed data to add first

1. Subjects: `maths`, `kerala-gk`, `indian-polity`, `indian-geography`, `reasoning`, `current-affairs`, `malayalam`, `english`.
2. Exam categories: `ldc`, `udc`, `degree-level`, `lp-up-assistant`, `sub-inspector`, `beat-forest-officer`.
3. One topic tree under `maths`: `problems-on-age`, `percentage`, `time-and-work`, `average`, `ratio-and-proportion`, `profit-and-loss`.
4. One exam paper: `Lakshya Kerala — Problems on Age Part II` with 37 questions from your `age.txt`, linked to `maths` → `problems-on-age`. Mark each with `source = Lakshya Kerala` and the original question number.

---

## 6. Validation rules for the importer

Check every row and collect all errors before saving:

| Rule | Error message |
|---|---|
| `question_type` is one of the four allowed values | Invalid question type |
| `subject_slug` exists and is active | Subject not found |
| `topic_slug`, when filled, exists under that subject | Topic not found |
| Each slug in `exam_categories` exists | Exam category not found: (slug) |
| `question_ml` is not empty | Malayalam question is missing |
| Choice types have `option_a_ml` … `option_d_ml` | Options A to D are required |
| Choice types have `correct_answers` | Correct answer is missing |
| `single_choice` / `true_false` has exactly one label in `correct_answers` | Only one correct answer allowed |
| `multiple_choice` has two or more labels in `correct_answers` | At least two correct answers needed |
| Every label in `correct_answers` exists in the options of that row | Correct answer matches no option: (label) |
| No duplicate labels among the filled options | Option (label) is used twice |
| `numeric` has a number in `numeric_answer` | Numeric answer is missing or not a number |
| `numeric` has no option text filled (or ignore the option text with a warning) | Options ignored for numeric question |
| `difficulty`, when filled, is easy / medium / hard | Invalid difficulty |
| `source_question_no`, when filled, is a positive whole number | Invalid question number |
| Duplicate check: same `subject_slug` + same `question_ml` already in the database | Question may already exist (skip or import anyway) |

---

## 7. What the developer builds on top of this

- **Models and enums:** `QuestionType`, `Difficulty`, `TestType`, `AttemptMode`, `AttemptStatus` as PHP backed enums. Cast `attempt_answers.selected_labels` to array.
- **Livewire pages:** dashboard, subject/topic picker, test player (one question at a time, auto-save to `attempt_answers`, timer, submit), result page with explanations, bookmarks list, history list.
- **Admin pages:** question list with filters, create/edit question, CSV import with preview, test builder (pick questions and order them), question reports.
- **Security:** never send `is_correct`, `explanation_*` or `numeric_answer` to the browser during a test. Send them only after submit, or after each answer in practice mode.
- **Performance:** index `questions.subject_id`, `questions.topic_id`, `questions.is_active`, `attempt_answers.attempt_id`. Fetch random questions for custom practice with `inRandomOrder()` on a filtered query.
