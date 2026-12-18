# Kerala PSC Exam Practice Platform — Developer Brief

Build a Malayalam-first exam practice platform for Kerala PSC aspirants with **Laravel 11, Livewire 3 and MySQL**.

Follow the database design and CSV format in `psc-platform-database-and-question-format.md` in the same folder.

## Users and roles

- **Student:** signs up, logs in, takes tests, sees results and history.
- **Admin:** manages questions, tests, papers and reports.
- Default language is Malayalam. Students can switch to English. Every text field has a Malayalam value and an optional English value. Show Malayalam when English is empty.

## Student screens

1. **Home / Dashboard:** exam categories, subjects, quick links to practice, mock tests and previous year papers.
2. **Practice picker:** choose exam category, subject and topic, then pick the number of questions. No timer.
3. **Test player:** one question at a time with a question palette, progress count and a countdown timer for timed tests. Answers save automatically, so a refresh does not lose work. Submit button asks for confirmation.
4. **Result page:** score, percentage, correct / wrong / skipped counts, time used, and a question-by-question review with the correct answer and explanation.
5. **History:** list of past attempts with links to result pages.
6. **Bookmarks:** saved questions for later practice.
7. **Profile:** name, language, password.

## Admin screens

1. **Question list:** search and filter by subject, topic, type, exam category and active status. Edit, deactivate and delete.
2. **Question form:** create and edit a question with its options, correct answer, explanations and source.
3. **CSV import:** upload the file, preview valid and invalid rows with error reasons, then import valid rows. Offer a sample CSV download and an error report download.
4. **Test builder:** create a test with title, exam category, type (practice, mock, previous year), duration, marks, negative mark, shuffle setting, then add and order questions.
5. **Exam papers:** manage previous year papers and link questions to them.
6. **Reports:** view user reports of wrong or unclear questions and mark them open, fixed or ignored.

## Question types

| Type | User input | Correct when |
|---|---|---|
| `single_choice` | Pick one option | Picked option is marked correct |
| `multiple_choice` | Pick two or more options | Picked set equals the full correct set |
| `true_false` | Pick ശരി / True or തെറ്റ് / False | Picked option is marked correct. The importer creates the two options automatically |
| `numeric` | Type a number | Difference from the stored answer is within tolerance |

Store "which is not correct", "odd one out", assertion-reason and match-the-following questions as `single_choice`. For match-the-following, write the pairs in the question text and use the four answer combinations as options A to D.

## Admin import rules

- One CSV row is one question. Use the 25-column format in the database document. Save as CSV UTF-8.
- Options are columns `option_a_ml` to `option_e_en`. At least options A to D are required for choice types. Leave them empty for numeric questions.
- `correct_answers` uses `B` for one answer and `A;C` for multiple answers. Leave empty for numeric questions.
- Validate every row before saving and show the line number and reason for each error. Save valid rows in one transaction and skip bad rows.
- Check that slugs for subject, topic and exam categories exist. Check that correct answers match real option labels.
- Warn when the same subject and Malayalam question text already exist.

## Scoring rules

- Marks per question and negative mark come from the test. Defaults: 1 mark, no negative mark.
- **Practice:** no negative mark. Show the correct answer and explanation right after each question.
- **Mock and previous year:** the timer runs. A wrong answer subtracts the negative mark. A skipped question gets 0. Show answers and explanations only after submit.
- `score = (correct × marks per question) − (wrong × negative mark)`. Keep a negative score as it is, but show 0% as the lowest percentage.
- `percentage = score / (total questions × marks per question) × 100`.
- Never send the correct answer, explanation or numeric answer to the browser during a test. Send them only after submit, or after each answer in practice mode.

## First data set

Seed subjects (maths, kerala-gk, indian-polity, indian-geography, reasoning, current-affairs, malayalam, english), exam categories (ldc, udc, degree-level, lp-up-assistant, sub-inspector, beat-forest-officer) and the maths topic `problems-on-age`. Then import the 37 questions from the Lakshya Kerala paper "Problems on Age Part II" as a previous year paper.

## Done when

A student can register, take a practice test and a timed mock test, and see a correct result with explanations. An admin can import a CSV, see row errors, build a test, and publish it.
