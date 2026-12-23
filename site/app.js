/* PSC Prep — exam practice demo (vanilla JS, no backend). */
(function () {
  "use strict";

  const HEADER_COLS = ["question_type","subject_slug","topic_slug","exam_categories","difficulty","question_ml","question_en","explanation_ml","explanation_en","option_a_ml","option_a_en","option_b_ml","option_b_en","option_c_ml","option_c_en","option_d_ml","option_d_en","option_e_ml","option_e_en","correct_answers","numeric_answer","numeric_tolerance","source","source_year","source_question_no"];
  const CHOICE_TYPES = ["single_choice", "multiple_choice", "true_false"];
  const TYPE_SET = ["single_choice", "multiple_choice", "true_false", "numeric"];
  const OWNER_HASHES = [
    "7f6ca5bcadf9ae494e71c5ab9ad99c2c2824a7e95a17e29160d2487389f91707"
  ];

  const T = {
    en: {
      brand: "PSC Prep", tagline: "Kerala PSC exam practice",
      home: "Home", practice: "Practice", mock: "Mock Test", papersNav: "Papers", history: "History", admin: "Questions",
      papers: "Papers", papersTitle: "Previous question papers", papersText: "Previous Kerala PSC question papers with answer keys, from 2011 to 2026. Open a paper to read it on PSC Thriller. It opens in a new tab.", papersSearch: "Search by exam, QP code or year…", openPaper: "Open paper", openPdf: "PDF", papersEmpty: "No papers match your search.", papersWord: "papers", codeLabel: "QP code", papersNote: "Links open PSC Thriller (pscthriller.com) in a new tab. PSC Prep does not host these papers.", papersLoading: "Loading papers…",
      switchLang: "മലയാളം", footNote: 'Practice demo · Questions from Lakshya Kerala "Problems on Age Part II"',
      heroKicker: "Kerala PSC", heroTitle: "Practice Kerala PSC exam questions",
      heroText: "Age problems from previous year papers, with clear steps in Malayalam and English.",
      startPractice: "Start practice", takeMock: "Take a mock test",
      statQuestions: "Questions", statTopics: "Topic", statLangs: "Languages", statSource: "Source paper", statPapers: "Question sets",
      availableTitle: "Available question sets", availableText: "Kerala PSC — LDC", topicAge: "Maths · Problems on Age",
      questionsWord: "questions", setsWord: "sets", start: "Start",
      paperNote: 'The age questions come from "Problems on Age Part II" — Lakshya Kerala; questions 13 to 37 were restated from a scanned paper to match the answer key. The LDC 2017 papers (79/2017, 50/2017 and 69/2017) questions are typed from the scanned question papers and follow their official answer keys; questions 41, 82 and 83 of 79/2017, questions 4, 5, 9, 77 and 93 of 50/2017 and question 22 of 69/2017 were deleted by the Commission and are left out. The Kerala GK, Constitution, Geography, Reasoning, Current Affairs, Science, Indian GK, Computer Awareness and Maths sets are practice questions on commonly asked topics. Current Affairs questions use news of 2026, checked in December 2026. Check them with the original sources before using them as exam material.',
      practiceSetupTitle: "Practice test", practiceSetupText: "No timer and no negative marking. You see the answer and the steps right after each question.",
      mockSetupTitle: "Mock test", mockSetupText: "Timed test. A wrong answer gets a negative mark. You see the answers only after you submit.",
      topic: "Question set", count: "Number of questions", all: "All", allTopics: "All question sets", minutes: "Time (minutes)",
      negativeNote: "Negative mark: 0.25 for each wrong answer", startTest: "Start test", back: "Back",
      question: "Question", of: "of", previous: "Previous", next: "Next", submit: "Submit test", confirmSubmit: "Submit the test now?",
      timer: "Time left", practiceMode: "Practice mode", mockMode: "Mock test",
      paletteTitle: "Questions", legendDone: "Answered", legendCurrent: "Current", legendTodo: "Not answered",
      typeAnswer: "Type your answer", checkAnswer: "Check answer",
      explanation: "Explanation", correctAnswerIs: "Correct answer", yourAnswer: "Your answer", skipped: "Not answered",
      right: "Correct", wrong: "Wrong", notAnswered: "Skipped", score: "Score", percentage: "Percentage",
      timeTaken: "Time taken", resultTitle: "Test result", practiceResult: "Practice result",
      review: "Answer review", tryAgain: "Try again", goHome: "Go home", viewHistory: "History",
      historyTitle: "Your test history", historyEmpty: "No tests yet. Start a practice test or a mock test.",
      clearHistory: "Clear history", date: "Date", mode: "Mode", marks: "Score", view: "View",
      lockTitle: "Owner only", lockText: "This page is for the site owner. Enter the owner code to open the question bank.",
      ownerCode: "Owner code", unlock: "Open page", wrongCode: "Wrong code. Try again.", lockBtn: "Lock page",
      adminTitle: "Question bank", adminText: "Questions are loaded from data/questions.json (the age paper, 3 LDC 2017 papers and 1315 practice sets). Import a CSV file in the question bank format to add more.",
      importTitle: "Import questions (CSV)", importText: "Choose a CSV file in the 25-column format. Every row is checked first and the result is shown before saving.",
      chooseFile: "Choose CSV file", checkFile: "Check file", noFile: "Please choose a CSV file first.",
      validRows: "Valid rows", invalidRows: "Rows with errors", preview: "Preview", line: "Row", status: "Status", problem: "Problem",
      importValid: "Import valid rows", imported: "Imported questions", importNothing: "No valid new rows to import. Fix the errors and try again.",
      duplicates: "Duplicate question (already in bank)", bankTitle: "All questions", searchPlaceholder: "Search questions…",
      resetCustom: "Remove imported questions", bankEmpty: "No questions match your search.",
      typeLabel: "Type", difficultyLabel: "Difficulty", answerLabel: "Answer", idLabel: "#",
      easy: "Easy", medium: "Medium", hard: "Hard",
      typeSingle: "Single answer", typeMulti: "Multiple answers", typeTF: "True / false", typeNumeric: "Number",
      sampleDownload: "Download sample CSV", allRowsOk: "All rows are valid.", rowsWithErrors: "rows have errors",
      notFound: "This test was not found.", attemptSaved: "Saved on this device only, in your profile history.",
      clearConfirm: "Clear all saved test history?", resetConfirm: "Remove all imported questions?",
      csvHeaderBad: "The CSV header row does not match the 25-column format.", csvEmpty: "The file has no rows.",
      valid: "OK", error: "Error", showsOnly: "Showing only the first 60 rows.", questionDeleted: "Question removed.",
      noQuestions: "No questions in the bank yet.",
      profile: "Profile", profileTitle: "Your profile", profileName: "Your name", profileNamePlaceholder: "Enter your name",
      saveName: "Save name", nameSaved: "Name saved.", defaultName: "PSC Learner", profileSince: "Member since",
      profileLocal: "Your profile, scores and history stay on this device only. They also work offline.",
      statTests: "Tests taken", statAnswered: "Questions answered", statAccuracy: "Accuracy", statTime: "Time practiced",
      statBest: "Best score", statStreak: "Day streak", daysWord: "days",
      progressTitle: "Progress by subject", progressEmpty: "No progress yet. Take a test to start.",
      activityTitle: "Recent activity", activityEmpty: "No activity yet. Take a test to start your progress.",
      viewAll: "All history", clearProfile: "Clear my data", clearProfileConfirm: "Clear your profile, scores and history on this device?",
      dataCleared: "All your data on this device was cleared.", offlineOn: "You are offline. Saved questions and your scores still work.",
      contentUpdated: "Content updated.", updateReady: "A new version is ready.", reload: "Reload", installApp: "Install app"
    },
    ml: {
      brand: "PSC പ്രിപ്പ്", tagline: "കേരള PSC പരീക്ഷാ പരിശീലനം",
      home: "ഹോം", practice: "പരിശീലനം", mock: "മോക്ക് ടെസ്റ്റ്", papersNav: "പേപ്പറുകൾ", history: "ചരിത്രം", admin: "ചോദ്യങ്ങൾ",
      papers: "പേപ്പറുകൾ", papersTitle: "മുൻവർഷ ചോദ്യപേപ്പറുകൾ", papersText: "2011 മുതൽ 2026 വരെയുള്ള കേരള PSC മുൻവർഷ ചോദ്യപേപ്പറുകളും ഉത്തരസൂചികയും. പേപ്പർ തുറക്കാൻ പേപ്പറിൽ ടാപ്പ് ചെയ്യൂ. അത് പുതിയ ടാബിൽ തുറക്കും.", papersSearch: "പരീക്ഷ, QP കോഡ്, വർഷം കൊണ്ട് തിരയൂ…", openPaper: "പേപ്പർ തുറക്കൂ", openPdf: "PDF", papersEmpty: "തിരയലിന് ഒത്ത പേപ്പറുകൾ ഇല്ല.", papersWord: "പേപ്പറുകൾ", codeLabel: "QP കോഡ്", papersNote: "ലിങ്കുകൾ PSC Thriller (pscthriller.com) സൈറ്റിൽ പുതിയ ടാബിൽ തുറക്കും. ആ പേപ്പറുകൾ ഈ സൈറ്റിൽ സൂക്ഷിക്കുന്നില്ല.", papersLoading: "പേപ്പറുകൾ ലോഡ് ചെയ്യുന്നു…",
      switchLang: "English", footNote: 'പരിശീലന ഡെമോ · ലക്ഷ്യ കേരള "Problems on Age Part II" ചോദ്യങ്ങൾ',
      heroKicker: "കേരള PSC", heroTitle: "കേരള PSC പരീക്ഷാ ചോദ്യങ്ങൾ പരിശീലിക്കൂ",
      heroText: "മുൻവർഷ ചോദ്യപേപ്പറുകളിലെ പ്രായ ചോദ്യങ്ങൾ. മലയാളത്തിലും ഇംഗ്ലീഷിലും ലളിതമായ ഘട്ടങ്ങളോടെ.",
      startPractice: "പരിശീലനം തുടങ്ങൂ", takeMock: "മോക്ക് ടെസ്റ്റ് എഴുതൂ",
      statQuestions: "ചോദ്യങ്ങൾ", statTopics: "വിഷയം", statLangs: "ഭാഷകൾ", statSource: "ഉറവിട പേപ്പർ", statPapers: "ചോദ്യസെറ്റുകൾ",
      availableTitle: "ലഭ്യമായ ചോദ്യശേഖരം", availableText: "കേരള PSC — LDC", topicAge: "ഗണിതം · പ്രായം",
      questionsWord: "ചോദ്യങ്ങൾ", setsWord: "സെറ്റുകൾ", start: "തുടങ്ങൂ",
      paperNote: '"Problems on Age Part II" — ലക്ഷ്യ കേരള പേപ്പറിൽ നിന്നുള്ള പ്രായ ചോദ്യങ്ങൾ; 13 മുതൽ 37 വരെയുള്ളവ ഉത്തരസൂചികയ്ക്ക് ഒത്ത ലളിതരൂപത്തിൽ എഴുതിയതാണ്. LDC 2017 (79/2017, 50/2017, 69/2017) ചോദ്യപേപ്പറുകളിലെ ചോദ്യങ്ങൾ സ്കാൻ ചെയ്ത പേപ്പറിൽ നിന്ന് ടൈപ്പ് ചെയ്തതും ഔദ്യോഗിക ഉത്തരസൂചിക പിന്തുടരുന്നതുമാണ്; കമ്മീഷൻ റദ്ദാക്കിയ 79/2017-ലെ 41, 82, 83, 50/2017-ലെ 4, 5, 9, 77, 93, 69/2017-ലെ 22 എന്നീ ചോദ്യങ്ങൾ ഒഴിവാക്കി. കേരള പഠനം, ഭരണഘടന, ഭൂമിശാസ്ത്രം, യുക്തിചിന്ത, സമകാലിക വിഷയങ്ങൾ, ശാസ്ത്രം, ഇന്ത്യൻ പൊതുവിജ്ഞാനം, കമ്പ്യൂട്ടർ പരിജ്ഞാനം, ഗണിതം സെറ്റുകൾ പൊതുവായി ചോദിക്കുന്ന വിഷയങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ള പരിശീലന ചോദ്യങ്ങളാണ്. സമകാലിക വിഷയ ചോദ്യങ്ങൾ 2026 ഡിസംബറിൽ ഒത്തുനോക്കിയ 2026-ലെ വാർത്തകളെ അടിസ്ഥാനമാക്കിയുള്ളവയാണ്. ഒറിജിനൽ ഉറവിടങ്ങളിൽ ഒത്തുനോക്കിയ ശേഷം ഉപയോഗിക്കുക.',
      practiceSetupTitle: "പരിശീലന ടെസ്റ്റ്", practiceSetupText: "സമയപരിധിയും നെഗറ്റീവ് മാർക്കിംഗും ഇല്ല. ഓരോ ചോദ്യത്തിനും ശേഷം ഉത്തരവും ഘട്ടങ്ങളും കാണാം.",
      mockSetupTitle: "മോക്ക് ടെസ്റ്റ്", mockSetupText: "സമയപരിധി ഉണ്ട്. തെറ്റായ ഉത്തരത്തിന് മാർക്ക് കുറയും. സമർപ്പിച്ച ശേഷം മാത്രം ഉത്തരങ്ങൾ കാണാം.",
      topic: "ചോദ്യസെറ്റ്", count: "ചോദ്യങ്ങളുടെ എണ്ണം", all: "എല്ലാം", allTopics: "എല്ലാ ചോദ്യസെറ്റുകളും", minutes: "സമയം (മിനിറ്റ്)",
      negativeNote: "നെഗറ്റീവ് മാർക്ക്: ഓരോ തെറ്റിനും 0.25", startTest: "ടെസ്റ്റ് തുടങ്ങൂ", back: "തിരികെ",
      question: "ചോദ്യം", of: "/", previous: "മുൻപത്തേത്", next: "അടുത്തത്", submit: "ടെസ്റ്റ് സമർപ്പിക്കൂ", confirmSubmit: "ടെസ്റ്റ് ഇപ്പോൾ സമർപ്പിക്കണോ?",
      timer: "ബാക്കി സമയം", practiceMode: "പരിശീലന മോഡ്", mockMode: "മോക്ക് ടെസ്റ്റ്",
      paletteTitle: "ചോദ്യങ്ങൾ", legendDone: "ഉത്തരം രേഖപ്പെടുത്തി", legendCurrent: "നിലവിൽ", legendTodo: "ഉത്തരം രേഖപ്പെടുത്തിയിട്ടില്ല",
      typeAnswer: "ഉത്തരം ഇവിടെ എഴുതൂ", checkAnswer: "ഉത്തരം പരിശോധിക്കൂ",
      explanation: "വിശദീകരണം", correctAnswerIs: "ശരിയായ ഉത്തരം", yourAnswer: "നിങ്ങളുടെ ഉത്തരം", skipped: "ഉത്തരം രേഖപ്പെടുത്തിയിട്ടില്ല",
      right: "ശരി", wrong: "തെറ്റ്", notAnswered: "ഒഴിവാക്കി", score: "സ്കോർ", percentage: "ശതമാനം",
      timeTaken: "എടുത്ത സമയം", resultTitle: "ടെസ്റ്റ് ഫലം", practiceResult: "പരിശീലന ഫലം",
      review: "ഉത്തര പരിശോധന", tryAgain: "വീണ്ടും ശ്രമിക്കൂ", goHome: "ഹോമിലേക്ക്", viewHistory: "ചരിത്രം",
      historyTitle: "നിങ്ങളുടെ ടെസ്റ്റ് ചരിത്രം", historyEmpty: "ഇതുവരെ ടെസ്റ്റുകൾ എഴുതിയിട്ടില്ല. പരിശീലനമോ മോക്ക് ടെസ്റ്റോ തുടങ്ങൂ.",
      clearHistory: "ചരിത്രം മായ്ക്കൂ", date: "തീയതി", mode: "മോഡ്", marks: "സ്കോർ", view: "കാണൂ",
      lockTitle: "ഉടമയ്ക്ക് മാത്രം", lockText: "ഈ പേജ് സൈറ്റ് ഉടമയ്ക്കുള്ളതാണ്. ചോദ്യശേഖരം തുറക്കാൻ ഉടമയുടെ കോഡ് നൽകൂ.",
      ownerCode: "ഉടമയുടെ കോഡ്", unlock: "പേജ് തുറക്കൂ", wrongCode: "തെറ്റായ കോഡ്. വീണ്ടും ശ്രമിക്കൂ.", lockBtn: "പേജ് ലോക്ക് ചെയ്യൂ",
      adminTitle: "ചോദ്യശേഖരം", adminText: "പ്രായ ചോദ്യപേപ്പറും LDC 2017 ചോദ്യപേപ്പറുകളും 1315 പരിശീലന സെറ്റുകളും ഇവിടെ ലോഡ് ചെയ്തിരിക്കുന്നു. കൂടുതൽ ചോദ്യങ്ങൾ ചേർക്കാൻ ചോദ്യശേഖര ഫോർമാറ്റിലുള്ള CSV ഫയൽ ഇംപോർട്ട് ചെയ്യൂ.",
      importTitle: "ചോദ്യങ്ങൾ ഇംപോർട്ട് ചെയ്യുക (CSV)", importText: "25 കോളങ്ങളുള്ള ഫോർമാറ്റിലുള്ള CSV ഫയൽ തിരഞ്ഞെടുക്കൂ. സേവ് ചെയ്യുന്നതിന് മുൻപ് ഓരോ വരിയും പരിശോധിച്ച് ഫലം കാണിക്കും.",
      chooseFile: "CSV ഫയൽ തിരഞ്ഞെടുക്കൂ", checkFile: "ഫയൽ പരിശോധിക്കൂ", noFile: "ആദ്യം ഒരു CSV ഫയൽ തിരഞ്ഞെടുക്കൂ.",
      validRows: "ശരിയായ വരികൾ", invalidRows: "തെറ്റുള്ള വരികൾ", preview: "പ്രിവ്യൂ", line: "വരി", status: "നില", problem: "പ്രശ്നം",
      importValid: "ശരിയായ വരികൾ ഇംപോർട്ട് ചെയ്യൂ", imported: "ഇംപോർട്ട് ചെയ്ത ചോദ്യങ്ങൾ", importNothing: "ഇംപോർട്ട് ചെയ്യാൻ പുതിയ ശരിയായ വരികൾ ഇല്ല. തെറ്റുകൾ പരിഹരിച്ച് വീണ്ടും ശ്രമിക്കൂ.",
      duplicates: "ഇതേ ചോദ്യം ഇതിനകം ശേഖരത്തിലുണ്ട്", bankTitle: "എല്ലാ ചോദ്യങ്ങളും", searchPlaceholder: "ചോദ്യങ്ങൾ തിരയൂ…",
      resetCustom: "ഇംപോർട്ട് ചെയ്ത ചോദ്യങ്ങൾ നീക്കൂ", bankEmpty: "തിരയലിന് ഒത്ത ചോദ്യങ്ങൾ ഇല്ല.",
      typeLabel: "തരം", difficultyLabel: "ബുദ്ധിമുട്ട്", answerLabel: "ഉത്തരം", idLabel: "#",
      easy: "എളുപ്പം", medium: "ഇടത്തരം", hard: "കഠിനം",
      typeSingle: "ഒരു ഉത്തരം", typeMulti: "പല ഉത്തരങ്ങൾ", typeTF: "ശരി / തെറ്റ്", typeNumeric: "സംഖ്യ",
      sampleDownload: "സാമ്പിൾ CSV ഡൗൺലോഡ്", allRowsOk: "എല്ലാ വരികളും ശരിയാണ്.", rowsWithErrors: "വരികളിൽ തെറ്റുകളുണ്ട്",
      notFound: "ഈ ടെസ്റ്റ് കണ്ടെത്തിയില്ല.", attemptSaved: "ഈ ഉപകരണത്തിൽ മാത്രം നിങ്ങളുടെ പ്രൊഫൈൽ ചരിത്രത്തിൽ സേവ് ചെയ്യുന്നു.",
      clearConfirm: "സേവ് ചെയ്ത എല്ലാ ടെസ്റ്റ് ചരിത്രവും മായ്ക്കണോ?", resetConfirm: "ഇംപോർട്ട് ചെയ്ത എല്ലാ ചോദ്യങ്ങളും നീക്കണോ?",
      csvHeaderBad: "CSV ഹെഡർ വരി 25 കോളം ഫോർമാറ്റുമായി ഒത്തുപോകുന്നില്ല.", csvEmpty: "ഫയലിൽ വരികൾ ഇല്ല.",
      valid: "ശരി", error: "തെറ്റ്", showsOnly: "ആദ്യത്തെ 60 വരികൾ മാത്രം കാണിക്കുന്നു.", questionDeleted: "ചോദ്യം നീക്കി.",
      noQuestions: "ശേഖരത്തിൽ ഇപ്പോൾ ചോദ്യങ്ങൾ ഇല്ല.",
      profile: "പ്രൊഫൈൽ", profileTitle: "നിങ്ങളുടെ പ്രൊഫൈൽ", profileName: "നിങ്ങളുടെ പേര്", profileNamePlaceholder: "പേര് ഇവിടെ എഴുതൂ",
      saveName: "പേര് സേവ് ചെയ്യൂ", nameSaved: "പേര് സേവ് ചെയ്തു.", defaultName: "PSC പഠിതാവ്", profileSince: "അംഗമായത്",
      profileLocal: "പ്രൊഫൈൽ, സ്കോർ, ചരിത്രം എന്നിവ ഈ ഉപകരണത്തിൽ മാത്രം സൂക്ഷിക്കുന്നു. ഇന്റർനെറ്റ് ഇല്ലാതെയും ഇവ പ്രവർത്തിക്കും.",
      statTests: "എഴുതിയ ടെസ്റ്റുകൾ", statAnswered: "ഉത്തരം നൽകിയ ചോദ്യങ്ങൾ", statAccuracy: "കൃത്യത", statTime: "പരിശീലന സമയം",
      statBest: "മികച്ച സ്കോർ", statStreak: "തുടർച്ചയായ ദിവസങ്ങൾ", daysWord: "ദിവസം",
      progressTitle: "വിഷയം തിരിച്ചുള്ള പുരോഗതി", progressEmpty: "ഇതുവരെ പുരോഗതി ഇല്ല. ഒരു ടെസ്റ്റ് എഴുതി തുടങ്ങൂ.",
      activityTitle: "സമീപകാല പ്രവർത്തനം", activityEmpty: "ഇതുവരെ പ്രവർത്തനം ഇല്ല. ഒരു ടെസ്റ്റ് എഴുതി തുടങ്ങൂ.",
      viewAll: "എല്ലാ ചരിത്രവും", clearProfile: "എന്റെ ഡാറ്റ മായ്ക്കൂ", clearProfileConfirm: "ഈ ഉപകരണത്തിലെ പ്രൊഫൈൽ, സ്കോർ, ചരിത്രം എന്നിവ മായ്ക്കണോ?",
      dataCleared: "ഈ ഉപകരണത്തിലെ എല്ലാ ഡാറ്റയും മായ്ച്ചു.", offlineOn: "നിങ്ങൾ ഓഫ്‌ലൈനാണ്. സേവ് ചെയ്ത ചോദ്യങ്ങളും സ്കോറുകളും ഇപ്പോഴും പ്രവർത്തിക്കും.",
      contentUpdated: "ഉള്ളടക്കം പുതുക്കി.", updateReady: "പുതിയ പതിപ്പ് തയ്യാറാണ്.", reload: "റീലോഡ്", installApp: "ആപ്പ് ഇൻസ്റ്റാൾ"
    }
  };

  let BASE = [];
  let PAPERS = [];
  let papersReady = false;
  let timerId = null;
  let state = {
    lang: localStorage.getItem("psc_lang") || "ml",
    adminPreview: null,
    adminMsg: "",
    adminSearch: "",
    paperSearch: "",
    ownerError: "",
    profileMsg: "",
    query: new URLSearchParams("")
  };

  /* ---------- helpers ---------- */
  function t(key) { return (T[state.lang] && T[state.lang][key]) || T.en[key] || key; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function loadJSON(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function custom() { const v = loadJSON("psc_custom_v1", []); return Array.isArray(v) ? v : []; }
  function bank() { return BASE.concat(custom()); }
  function findQ(id) { return bank().find(function (q) { return q.id === Number(id); }); }
  function getActive() {
    try { const v = JSON.parse(sessionStorage.getItem("psc_active_v1") || "null"); return v == null ? null : v; } catch (e) { return null; }
  }
  function setActive(a) {
    if (a) sessionStorage.setItem("psc_active_v1", JSON.stringify(a));
    else sessionStorage.removeItem("psc_active_v1");
  }
  function getAttempts() { const v = loadJSON("psc_attempts_v1", []); return Array.isArray(v) ? v : []; }
  function saveAttempts(a) { localStorage.setItem("psc_attempts_v1", JSON.stringify(a)); }
  function isOwner() { return localStorage.getItem("psc_owner_v1") === "1"; }
  async function sha256Hex(str) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    } catch (e) { return ""; }
  }

  function qText(q) { return state.lang === "en" ? (q.question_en || q.question_ml) : q.question_ml; }
  function optText(o) { return state.lang === "en" ? (o.en || o.ml) : o.ml; }
  function explText(q) { return state.lang === "en" ? (q.explanation_en || q.explanation_ml) : q.explanation_ml; }
  function prettySlug(s) {
    return String(s || "").split("-").filter(Boolean).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(" ") || "General";
  }
  function paperLabel(q) {
    return state.lang === "en" ? (q.paper_en || q.paper_ml || prettySlug(q.topic)) : (q.paper_ml || q.paper_en || prettySlug(q.topic));
  }
  function subjectLabel(q) {
    return state.lang === "en" ? (q.subject_en || prettySlug(q.subject)) : (q.subject_ml || q.subject_en || prettySlug(q.subject));
  }
  function topicIcon(slug) {
    return ({ "problems-on-age": "∑", "kerala-gk": "കേ", "indian-polity": "⚖", "indian-geography": "ഭൂ", "reasoning": "യു", "current-affairs": "സമ", "science": "ശാ", "indian-gk": "ഭാ", "computer-awareness": "കം", "maths": "ഗ", "ldc-2017": "പേ" })[slug] || "Q";
  }
  function topicsList() {
    const map = {};
    const list = [];
    bank().forEach(function (q) {
      const slug = q.topic || "general";
      if (!map[slug]) {
        map[slug] = { slug: slug, label: paperLabel(q), subject: subjectLabel(q), exam: q.exam || "ldc", count: 0, sets: {}, setCount: 0 };
        list.push(map[slug]);
      }
      const pk = state.lang === "en" ? (q.paper_en || q.paper_ml) : (q.paper_ml || q.paper_en);
      if (pk && !map[slug].sets[pk]) { map[slug].sets[pk] = 1; map[slug].setCount++; }
      map[slug].count++;
    });
    list.forEach(function (tp) {
      if (tp.setCount > 1) tp.label = tp.subject;
      delete tp.sets;
    });
    return list;
  }
  function typeLabel(type) {
    return { single_choice: t("typeSingle"), multiple_choice: t("typeMulti"), true_false: t("typeTF"), numeric: t("typeNumeric") }[type] || type;
  }
  function diffLabel(d) { return { easy: t("easy"), medium: t("medium"), hard: t("hard") }[d] || d; }
  function answerHtml(q) {
    if (q.type === "numeric") return esc(String(q.numeric_answer));
    return q.correct.map(function (l) {
      const o = (q.options || []).find(function (x) { return x.label === l; });
      return l + (o ? ". " + esc(optText(o)) : "");
    }).join("<br>");
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function fmtDur(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    if (state.lang === "en") return m + "m " + s + "s";
    return m + " മിനിറ്റ് " + s + " സെക്കൻഡ്";
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function grade(q, ans) {
    if (!ans) return "skipped";
    if (q.type === "numeric") {
      if (ans.text == null || String(ans.text).trim() === "") return "skipped";
      const v = Number(ans.text);
      if (isNaN(v)) return "wrong";
      const tol = Number(q.numeric_tolerance || 0);
      return Math.abs(v - Number(q.numeric_answer)) <= tol ? "correct" : "wrong";
    }
    const sel = ans.selected || [];
    if (!sel.length) return "skipped";
    const a = sel.slice().sort().join(";");
    const b = (q.correct || []).slice().sort().join(";");
    return a === b ? "correct" : "wrong";
  }

  /* ---------- static texts ---------- */
  function updateStatic() {
    document.documentElement.lang = state.lang === "ml" ? "ml" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("nav a[data-nav]").forEach(function (a) { a.textContent = t(a.dataset.nav); });
    document.getElementById("langBtn").textContent = t("switchLang");
    document.querySelectorAll('nav a[data-nav="admin"]').forEach(function (a) {
      a.style.display = isOwner() ? "" : "none";
    });
    updateNet();
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("psc_lang", lang);
    updateStatic();
    route();
  }

  /* ---------- routing ---------- */
  function route() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    const hash = location.hash || "#/";
    const raw = hash.replace(/^#\/?/, "");
    const qi = raw.indexOf("?");
    state.query = new URLSearchParams(qi === -1 ? "" : raw.slice(qi + 1));
    const pathPart = qi === -1 ? raw : raw.slice(0, qi);
    const parts = pathPart.split("/");
    const page = parts[0] || "home";
    const navKey = page === "test" ? ((getActive() || {}).mode === "mock" ? "mock" : "practice") : page;
    document.querySelectorAll("nav a[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.dataset.nav === navKey);
    });
    if (page === "practice" || page === "mock") renderSetup(page);
    else if (page === "test") renderTest();
    else if (page === "result") renderResult(parts[1]);
    else if (page === "papers") renderPapers();
    else if (page === "history") renderHistory();
    else if (page === "profile") renderProfile();
    else if (page === "admin") { if (isOwner()) renderAdmin(); else renderLocked(); }
    else renderHome();
    if (page !== "profile" && state.profileMsg) state.profileMsg = "";
    window.scrollTo(0, 0);
  }

  const app = document.getElementById("app");

  /* ---------- home ---------- */
  function renderHome() {
    const b = bank();
    const tps = topicsList();
    const cards = tps.map(function (tp) {
      return '<div class="card set-card">'
        + '  <div class="set-icon">' + esc(topicIcon(tp.slug)) + '</div>'
        + '  <div class="set-info">'
        + '    <h3>' + esc(tp.label) + '</h3>'
        + '    <p class="muted small">' + (tp.setCount > 1 ? tp.setCount + ' ' + esc(t("setsWord")) + ' · ' : esc(tp.subject) + ' · ') + tp.count + ' ' + esc(t("questionsWord")) + '</p>'
        + '    <div class="chips"><span class="chip">' + esc(String(tp.exam).toUpperCase()) + '</span></div>'
        + '  </div>'
        + '  <div class="btn-row">'
        + '    <a class="btn btn-primary btn-sm" href="#/practice?topic=' + encodeURIComponent(tp.slug) + '">' + esc(t("startPractice")) + '</a>'
        + '    <a class="btn btn-sm" href="#/mock?topic=' + encodeURIComponent(tp.slug) + '">' + esc(t("takeMock")) + '</a>'
        + '  </div>'
        + '</div>';
    }).join("");
    let html = ''
      + '<section class="hero">'
      + '  <div class="hero-main">'
      + '    <div class="hero-kicker">' + esc(t("heroKicker")) + '</div>'
      + '    <h1>' + esc(t("heroTitle")) + '</h1>'
      + '    <p>' + esc(t("heroText")) + '</p>'
      + '    <div class="btn-row">'
      + '      <a class="btn btn-primary" href="#/practice">' + esc(t("startPractice")) + '</a>'
      + '      <a class="btn btn-ghost" href="#/mock">' + esc(t("takeMock")) + '</a>'
      + '      <a class="btn btn-ghost" href="#/papers">' + esc(t("papers")) + (PAPERS.length ? ' (' + PAPERS.length + ')' : '') + '</a>'
      + '    </div>'
      + '  </div>'
      + '  <div class="hero-side"><div class="stat-grid">'
      + '    <div class="stat"><strong>' + b.length + '</strong><span>' + esc(t("statQuestions")) + '</span></div>'
      + '    <div class="stat"><strong>' + tps.length + '</strong><span>' + esc(t("statPapers")) + '</span></div>'
      + '    <div class="stat"><strong>2</strong><span>' + esc(t("statLangs")) + '</span></div>'
      + '    <div class="stat"><strong>LDC</strong><span>' + esc(t("statSource")) + '</span></div>'
      + '  </div></div>'
      + '</section>'
      + '<h2 class="section-title">' + esc(t("availableTitle")) + '</h2>'
      + cards
      + '<div class="note">' + esc(t("paperNote")) + '</div>';
    app.innerHTML = html;
  }

  /* ---------- previous papers ---------- */
  function paperMatches(p, term) {
    if (!term) return true;
    return (p.title + " " + (p.code || "") + " " + (p.year || "")).toLowerCase().indexOf(term) !== -1;
  }
  function paperListHtml() {
    const term = state.paperSearch.trim().toLowerCase();
    const list = PAPERS.filter(function (p) { return paperMatches(p, term); });
    if (!list.length) return '<div class="empty">' + esc(t("papersEmpty")) + '</div>';
    let html = '';
    const years = [];
    list.forEach(function (p) { const y = p.year || "—"; if (years.indexOf(y) === -1) years.push(y); });
    years.forEach(function (y) {
      const items = list.filter(function (p) { return (p.year || "—") === y; });
      html += '<h2 class="section-title">' + esc(y) + ' <span class="muted small">· ' + items.length + ' ' + esc(t("papersWord")) + '</span></h2>';
      items.forEach(function (p) {
        html += '<div class="card paper-row">'
          + '  <div class="paper-info">'
          + '    <h3>' + esc(p.title) + '</h3>'
          + '    <div class="chips">'
          + (p.code ? '<span class="chip">' + esc(p.code) + '</span>' : '')
          + '    <span class="chip gray">' + esc(p.year || "—") + '</span>'
          + '    </div>'
          + '  </div>'
          + '  <div class="btn-row">'
          + '    <a class="btn btn-primary btn-sm" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("openPaper")) + '</a>'
          + (p.pdf ? '<a class="btn btn-sm" href="' + esc(p.pdf) + '" target="_blank" rel="noopener noreferrer">' + esc(t("openPdf")) + '</a>' : '')
          + '  </div>'
          + '</div>';
      });
    });
    return html;
  }
  function renderPapers() {
    let html = ''
      + '<div class="page-head">'
      + '  <h1>' + esc(t("papersTitle")) + '</h1>'
      + '  <p class="muted">' + esc(t("papersText")) + '</p>'
      + '</div>'
      + '<div class="card">'
      + '  <div class="search-row">'
      + '    <input type="search" class="input" id="paperSearch" placeholder="' + esc(t("papersSearch")) + '" value="' + esc(state.paperSearch) + '" aria-label="' + esc(t("papersSearch")) + '">'
      + '    <span class="muted small">' + PAPERS.length + ' ' + esc(t("papersWord")) + '</span>'
      + '  </div>'
      + '  <div class="note">' + esc(t("papersNote")) + '</div>'
      + '</div>'
      + '<div id="paperList">' + (papersReady ? paperListHtml() : '<div class="empty">' + esc(t("papersLoading")) + '</div>') + '</div>';
    app.innerHTML = html;
    const searchEl = document.getElementById("paperSearch");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        state.paperSearch = searchEl.value;
        const box = document.getElementById("paperList");
        if (box) box.innerHTML = paperListHtml();
      });
    }
  }

  /* ---------- setup ---------- */
  function fillCountOptions() {
    const topicSel = document.getElementById("topicSel");
    const countSel = document.getElementById("countSel");
    if (!topicSel || !countSel) return;
    const topic = topicSel.value;
    const b = bank();
    const total = topic === "all" ? b.length : b.filter(function (q) { return q.topic === topic; }).length;
    if (!total) { countSel.innerHTML = ''; return; }
    const prev = Number(countSel.value);
    const nums = [5, 10, 15, 20, 30].filter(function (n) { return n < total; }).concat([total]).filter(function (n, i, arr) { return arr.indexOf(n) === i; });
    countSel.innerHTML = nums.map(function (n) {
      const label = n === total ? t("all") + " (" + total + ")" : String(n);
      return '<option value="' + n + '">' + label + '</option>';
    }).join("");
    const pick = nums.indexOf(prev) !== -1 ? prev : (nums.indexOf(10) !== -1 ? 10 : nums[nums.length - 1]);
    countSel.value = String(pick);
  }

  function renderSetup(mode) {
    const b = bank();
    const isMock = mode === "mock";
    const tps = topicsList();
    const wanted = state.query.get("topic");
    const current = tps.some(function (x) { return x.slug === wanted; }) ? wanted : (tps[0] ? tps[0].slug : "all");
    const topicOpts = tps.map(function (x) {
      return '<option value="' + esc(x.slug) + '"' + (x.slug === current ? " selected" : "") + '>' + esc(x.label) + ' (' + x.count + ')</option>';
    }).join("") + '<option value="all"' + (current === "all" ? " selected" : "") + '>' + esc(t("allTopics")) + ' (' + b.length + ')</option>';
    let html = ''
      + '<div class="page-head">'
      + '  <h1>' + esc(isMock ? t("mockSetupTitle") : t("practiceSetupTitle")) + '</h1>'
      + '  <p class="muted" style="margin:0">' + esc(isMock ? t("mockSetupText") : t("practiceSetupText")) + '</p>'
      + '</div>'
      + '<div class="card">'
      + '  <div class="setup-grid">'
      + '    <div class="field"><label>' + esc(t("topic")) + '</label><select class="select" id="topicSel">' + topicOpts + '</select></div>'
      + '    <div class="field"><label>' + esc(t("count")) + '</label><select class="select" id="countSel"></select></div>';
    if (isMock) {
      html += ''
        + '    <div class="field"><label>' + esc(t("minutes")) + '</label><select class="select" id="minSel">'
        + '      <option value="10">10</option><option value="15" selected>15</option><option value="20">20</option><option value="30">30</option>'
        + '    </select></div>';
    } else {
      html += ''
        + '    <div class="field"><label>' + esc(t("mode")) + '</label><div class="fixed-val">' + esc(t("practiceMode")) + '</div></div>';
    }
    html += '  </div>';
    if (isMock) html += '<p class="muted small">' + esc(t("negativeNote")) + '</p>';
    html += ''
      + '  <div class="btn-row" style="margin-top:18px">'
      + '    <button type="button" class="btn btn-primary" data-action="start-test" data-mode="' + mode + '">' + esc(t("startTest")) + '</button>'
      + '    <a class="btn btn-ghost" href="#/">' + esc(t("back")) + '</a>'
      + '  </div>'
      + '</div>';
    app.innerHTML = html;
    fillCountOptions();
    const topicEl = document.getElementById("topicSel");
    if (topicEl) topicEl.addEventListener("change", fillCountOptions);
  }

  function startTest(mode) {
    const b = bank();
    if (!b.length) return;
    const countEl = document.getElementById("countSel");
    const topicEl = document.getElementById("topicSel");
    const topic = topicEl ? topicEl.value : "all";
    const pool = topic === "all" ? b : b.filter(function (q) { return q.topic === topic; });
    if (!pool.length) return;
    const n = Math.min(Number(countEl ? countEl.value : 10), pool.length);
    const ids = shuffle(pool.map(function (q) { return q.id; })).slice(0, n);
    let mins = 0;
    if (mode === "mock") {
      const minEl = document.getElementById("minSel");
      mins = minEl ? Number(minEl.value) : 15;
    }
    const active = {
      mode: mode,
      startedAt: Date.now(),
      durationSec: mins * 60,
      marks: 1,
      negative: mode === "mock" ? 0.25 : 0,
      qids: ids,
      index: 0,
      answers: {}
    };
    setActive(active);
    location.hash = "#/test";
  }

  /* ---------- test player ---------- */
  function renderTest() {
    const a = getActive();
    if (!a) { location.hash = "#/"; return; }
    const b = bank();
    const q = b.find(function (x) { return x.id === a.qids[a.index]; });
    if (!q) { location.hash = "#/"; return; }
    const qid = q.id;
    const ans = a.answers[qid] || { selected: [], text: "", checked: false };
    const total = a.qids.length;
    const isPractice = a.mode === "practice";
    const checked = isPractice && ans.checked;

    // palette
    let pal = "";
    a.qids.forEach(function (id, i) {
      const an = a.answers[id];
      const done = an && ((an.selected && an.selected.length) || (an.text != null && String(an.text).trim() !== ""));
      let cls = "pal-btn";
      if (i === a.index) cls += " current";
      else if (done) cls += " done";
      pal += '<button type="button" class="' + cls + '" data-action="goto" data-index="' + i + '">' + (i + 1) + '</button>';
    });

    // options
    let optsHtml = "";
    if (q.type === "numeric") {
      optsHtml += '<div class="numeric-row">'
        + '<input id="numericInput" class="input" type="number" step="any" inputmode="decimal" placeholder="' + esc(t("typeAnswer")) + '" value="' + esc(ans.text || "") + '"' + (checked ? " disabled" : "") + '>'
        + (isPractice && !checked ? '<button type="button" class="btn btn-primary" data-action="check-numeric">' + esc(t("checkAnswer")) + '</button>' : "")
        + '</div>';
    } else {
      (q.options || []).forEach(function (o) {
        let cls = "option";
        const sel = (ans.selected || []).indexOf(o.label) !== -1;
        if (checked) {
          if (o.correct) cls += " correct";
          else if (sel) cls += " wrong";
        } else if (sel) cls += " selected";
        optsHtml += '<button type="button" class="' + cls + '" data-action="pick" data-label="' + o.label + '"' + (checked ? " disabled" : "") + '>'
          + '<span class="opt-key">' + o.label + '</span><span class="opt-text">' + esc(optText(o)) + '</span>'
          + (checked && o.correct ? '<span class="tag ok">✓</span>' : '')
          + '</button>';
      });
    }

    // feedback (practice mode)
    let feedback = "";
    if (checked) {
      const res = grade(q, ans);
      const ok = res === "correct";
      feedback = '<div class="feedback ' + (ok ? "ok" : "bad") + '">'
        + '<strong>' + (ok ? "✓ " + esc(t("right")) : "✗ " + esc(t("wrong"))) + '</strong>'
        + '<p>' + esc(t("correctAnswerIs")) + ': ' + answerHtml(q) + '</p>'
        + (explText(q) ? '<div class="explain"><h4>' + esc(t("explanation")) + '</h4><p>' + esc(explText(q)) + '</p></div>' : '')
        + '</div>';
    }

    const isLast = a.index === total - 1;
    const modeLabel = a.mode === "mock" ? t("mockMode") : t("practiceMode");

    let html = ''
      + '<div class="test-top">'
      + '  <div class="btn-row">'
      + '    <span class="chip">' + esc(modeLabel) + '</span>'
      + '    <span class="muted small">' + esc(t("question")) + ' ' + (a.index + 1) + ' ' + esc(t("of")) + ' ' + total + '</span>'
      + '  </div>'
      + '  <div class="btn-row">'
      + (a.mode === "mock" ? '<span class="timer" id="timer"></span>' : '')
      + '    <button type="button" class="btn btn-sm" data-action="submit">' + esc(t("submit")) + '</button>'
      + '  </div>'
      + '</div>'
      + '<div class="test-layout">'
      + '  <div class="card">'
      + '    <div class="q-meta">'
      + '      <span class="chip gray">' + esc(t("question")) + ' ' + (a.index + 1) + '</span>'
      + '      <span class="chip gray">' + esc(paperLabel(q)) + '</span>'
      + '      <span class="chip gray">' + esc(typeLabel(q.type)) + '</span>'
      + '      <span class="chip amber">' + esc(diffLabel(q.difficulty)) + '</span>'
      + (q.type === "multiple_choice" ? '<span class="chip gray">' + esc(state.lang === "en" ? "Choose all correct options" : "ശരിയായ എല്ലാ ഉത്തരങ്ങളും തിരഞ്ഞെടുക്കൂ") + '</span>' : '')
      + '    </div>'
      + '    <p class="q-text">' + esc(qText(q)) + '</p>'
      + '    <div class="options">' + optsHtml + '</div>'
      + feedback
      + '    <div class="footer-nav">'
      + '      <button type="button" class="btn btn-ghost" data-action="prev"' + (a.index === 0 ? " disabled" : "") + '>← ' + esc(t("previous")) + '</button>'
      + '      <div class="right">'
      + (isLast
          ? '<button type="button" class="btn btn-primary" data-action="submit">' + esc(t("submit")) + '</button>'
          : '<button type="button" class="btn btn-primary" data-action="next">' + esc(t("next")) + ' →</button>')
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '  <aside class="card palette-card">'
      + '    <h3>' + esc(t("paletteTitle")) + '</h3>'
      + '    <div class="palette">' + pal + '</div>'
      + '    <div class="legend">'
      + '      <span><i class="dot done"></i>' + esc(t("legendDone")) + '</span>'
      + '      <span><i class="dot current"></i>' + esc(t("legendCurrent")) + '</span>'
      + '      <span><i class="dot"></i>' + esc(t("legendTodo")) + '</span>'
      + '    </div>'
      + '  </aside>'
      + '</div>';
    app.innerHTML = html;

    const numEl = document.getElementById("numericInput");
    if (numEl) {
      numEl.addEventListener("input", function () {
        const act = getActive();
        if (!act) return;
        const id = act.qids[act.index];
        if (!act.answers[id]) act.answers[id] = { selected: [], text: "", checked: false };
        act.answers[id].text = numEl.value;
        setActive(act);
      });
    }

    if (a.mode === "mock") startTimer(a);
  }

  function startTimer(a) {
    if (timerId) { clearInterval(timerId); timerId = null; }
    const tick = function () {
      const el = document.getElementById("timer");
      if (!el) { clearInterval(timerId); timerId = null; return; }
      const left = Math.max(0, Math.round((a.startedAt + a.durationSec * 1000 - Date.now()) / 1000));
      el.textContent = t("timer") + ": " + fmtTime(left);
      el.classList.toggle("low", left <= 60);
      if (left <= 0) {
        clearInterval(timerId); timerId = null;
        finishTest();
      }
    };
    tick();
    timerId = setInterval(tick, 500);
  }

  function pickOption(label) {
    const a = getActive();
    if (!a) return;
    const q = findQ(a.qids[a.index]);
    if (!q) return;
    const isPractice = a.mode === "practice";
    const cur = a.answers[q.id] || { selected: [], text: "", checked: false };
    if (isPractice && cur.checked) return;
    if (q.type === "multiple_choice") {
      const i = cur.selected.indexOf(label);
      if (i === -1) cur.selected.push(label); else cur.selected.splice(i, 1);
    } else {
      cur.selected = [label];
    }
    cur.checked = isPractice;
    a.answers[q.id] = cur;
    setActive(a);
    renderTest();
  }

  function checkNumeric() {
    const a = getActive();
    if (!a) return;
    const q = findQ(a.qids[a.index]);
    const el = document.getElementById("numericInput");
    if (!q || !el) return;
    const cur = a.answers[q.id] || { selected: [], text: "", checked: false };
    cur.text = el.value;
    cur.checked = a.mode === "practice";
    a.answers[q.id] = cur;
    setActive(a);
    renderTest();
  }

  function goTo(index) {
    const a = getActive();
    if (!a) return;
    a.index = Math.max(0, Math.min(a.qids.length - 1, index));
    setActive(a);
    renderTest();
    window.scrollTo(0, 0);
  }

  function finishTest() {
    const a = getActive();
    if (!a) { location.hash = "#/"; return; }
    const b = bank();
    let score = 0, c = 0, w = 0, s = 0;
    const answers = {};
    a.qids.forEach(function (qid) {
      const q = b.find(function (x) { return x.id === qid; });
      if (!q) return;
      const ans = a.answers[qid] || { selected: [], text: "" };
      const res = grade(q, ans);
      let m = 0;
      if (res === "correct") { c++; m = a.marks; }
      else if (res === "wrong") { w++; m = -a.negative; }
      else s++;
      score += m;
      answers[qid] = { selected: ans.selected || [], text: ans.text || "", result: res, marks: m };
    });
    const total = a.qids.length;
    const pct = total ? Math.max(0, (score / (total * a.marks)) * 100) : 0;
    const attempt = {
      id: "a" + Date.now(),
      mode: a.mode,
      startedAt: a.startedAt,
      submittedAt: Date.now(),
      seconds: Math.round((Date.now() - a.startedAt) / 1000),
      total: total, marks: a.marks, negative: a.negative,
      qids: a.qids, answers: answers,
      score: Math.round(score * 100) / 100,
      pct: Math.round(pct * 10) / 10,
      correctCount: c, wrongCount: w, skippedCount: s
    };
    const list = getAttempts();
    list.unshift(attempt);
    saveAttempts(list.slice(0, 50));
    recordStats(attempt);
    setActive(null);
    if (timerId) { clearInterval(timerId); timerId = null; }
    location.hash = "#/result/" + attempt.id;
  }

  /* ---------- result ---------- */
  function renderResult(id) {
    const a = getAttempts().find(function (x) { return x.id === id; });
    if (!a) {
      app.innerHTML = '<div class="card empty"><p>' + esc(t("notFound")) + '</p><a class="btn btn-primary" href="#/">' + esc(t("goHome")) + '</a></div>';
      return;
    }
    const b = bank();
    const pct = Math.max(0, Math.min(100, a.pct || 0));
    const ring = '<div class="score-ring" style="--p:' + pct + '"><div class="score-ring-in"><strong>' + (Math.round(pct * 10) / 10) + '%</strong><span>' + esc(t("percentage")) + '</span></div></div>';

    let review = "";
    a.qids.forEach(function (qid, i) {
      const q = b.find(function (x) { return x.id === qid; });
      if (!q) return;
      const ans = a.answers[qid] || { selected: [], text: "", result: "skipped" };
      let opts = "";
      if (q.type === "numeric") {
        opts = '<p class="small" style="margin:6px 0">' + esc(t("yourAnswer")) + ': <strong>' + (ans.text ? esc(ans.text) : esc(t("skipped"))) + '</strong> · ' + esc(t("correctAnswerIs")) + ': <strong>' + esc(String(q.numeric_answer)) + '</strong></p>';
      } else {
        (q.options || []).forEach(function (o) {
          const sel = (ans.selected || []).indexOf(o.label) !== -1;
          let cls = "option";
          if (o.correct) cls += " correct";
          if (sel && !o.correct) cls += " wrong";
          opts += '<div class="' + cls + '"><span class="opt-key">' + o.label + '</span><span class="opt-text">' + esc(optText(o)) + '</span>'
            + (sel ? '<span class="tag">' + esc(t("yourAnswer")) + '</span>' : '')
            + (o.correct ? '<span class="tag ok">✓</span>' : '')
            + '</div>';
        });
      }
      const resChip = ans.result === "correct" ? '<span class="chip">✓ ' + esc(t("right")) + '</span>'
        : ans.result === "wrong" ? '<span class="chip red">✗ ' + esc(t("wrong")) + '</span>'
        : '<span class="chip gray">' + esc(t("notAnswered")) + '</span>';
      const optionsBlock = q.type === "numeric" ? opts : '<div class="options">' + opts + '</div>';
      review += '<div class="card review-item">'
        + '<div class="review-head"><span class="chip gray">' + esc(t("question")) + ' ' + (i + 1) + '</span>' + resChip + '<span class="chip amber">' + esc(diffLabel(q.difficulty)) + '</span></div>'
        + '<p class="q-text">' + esc(qText(q)) + '</p>'
        + optionsBlock
        + (explText(q) ? '<div class="explain" style="background:#fafcfa;border:1px solid var(--line)"><h4>' + esc(t("explanation")) + '</h4><p>' + esc(explText(q)) + '</p></div>' : '')
        + '</div>';
    });

    let html = ''
      + '<div class="page-head"><h1>' + esc(a.mode === "practice" ? t("practiceResult") : t("resultTitle")) + '</h1>'
      + '<p class="muted" style="margin:0">' + new Date(a.submittedAt).toLocaleString(state.lang === "ml" ? "ml-IN" : "en-IN") + ' · ' + esc(a.mode === "mock" ? t("mockMode") : t("practiceMode")) + '</p></div>'
      + '<div class="card">'
      + '  <div class="result-hero">'
      +      ring
      + '    <div>'
      + '      <div class="score-grid">'
      + '        <div class="score-cell"><strong>' + a.score + '</strong><span>' + esc(t("score")) + '</span></div>'
      + '        <div class="score-cell"><strong>' + a.total + '</strong><span>' + esc(t("questionsWord")) + '</span></div>'
      + '        <div class="score-cell ok"><strong>' + a.correctCount + '</strong><span>' + esc(t("right")) + '</span></div>'
      + '        <div class="score-cell bad"><strong>' + a.wrongCount + '</strong><span>' + esc(t("wrong")) + '</span></div>'
      + '        <div class="score-cell"><strong>' + a.skippedCount + '</strong><span>' + esc(t("notAnswered")) + '</span></div>'
      + '        <div class="score-cell"><strong>' + esc(fmtTime(a.seconds)) + '</strong><span>' + esc(t("timeTaken")) + '</span></div>'
      + '      </div>'
      + '      <div class="btn-row" style="margin-top:16px">'
      + '        <a class="btn btn-primary" href="#/' + (a.mode === "mock" ? "mock" : "practice") + '">' + esc(t("tryAgain")) + '</a>'
      + '        <a class="btn" href="#/history">' + esc(t("viewHistory")) + '</a>'
      + '        <a class="btn btn-ghost" href="#/">' + esc(t("goHome")) + '</a>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<h2 class="section-title">' + esc(t("review")) + '</h2>'
      + review
      + '<p class="muted small" style="margin-top:14px">' + esc(t("attemptSaved")) + '</p>';
    app.innerHTML = html;
  }

  /* ---------- history ---------- */
  function renderHistory() {
    const list = getAttempts();
    let html = '<div class="page-head"><h1>' + esc(t("historyTitle")) + '</h1></div>';
    if (!list.length) {
      html += '<div class="card empty"><p>' + esc(t("historyEmpty")) + '</p><a class="btn btn-primary" href="#/practice">' + esc(t("startPractice")) + '</a></div>';
      app.innerHTML = html;
      return;
    }
    html += '<div class="card"><div class="table-wrap"><table class="table"><thead><tr>'
      + '<th>' + esc(t("date")) + '</th><th>' + esc(t("mode")) + '</th><th>' + esc(t("marks")) + '</th><th>' + esc(t("percentage")) + '</th><th></th>'
      + '</tr></thead><tbody>';
    list.forEach(function (a) {
      html += '<tr>'
        + '<td class="num">' + esc(new Date(a.submittedAt).toLocaleDateString(state.lang === "ml" ? "ml-IN" : "en-IN") + " " + new Date(a.submittedAt).toLocaleTimeString(state.lang === "ml" ? "ml-IN" : "en-IN", { hour: "2-digit", minute: "2-digit" })) + '</td>'
        + '<td>' + esc(a.mode === "mock" ? t("mockMode") : t("practiceMode")) + '</td>'
        + '<td class="num">' + a.score + ' / ' + a.total + '</td>'
        + '<td class="num">' + a.pct + '%</td>'
        + '<td class="num"><a class="btn btn-sm" href="#/result/' + esc(a.id) + '">' + esc(t("view")) + '</a></td>'
        + '</tr>';
    });
    html += '</tbody></table></div></div>'
      + '<div class="btn-row" style="margin-top:16px"><button type="button" class="btn btn-danger btn-sm" data-action="clear-history">' + esc(t("clearHistory")) + '</button></div>';
    app.innerHTML = html;
  }

  /* ---------- profile and progress ---------- */
  function getProfile() {
    const p = loadJSON("psc_profile_v1", null);
    return p && typeof p === "object" ? p : { name: "", createdAt: Date.now() };
  }
  function saveProfile(p) { localStorage.setItem("psc_profile_v1", JSON.stringify(p)); }
  function defaultStats() {
    return { tests: 0, practice: 0, mock: 0, questions: 0, correct: 0, wrong: 0, skipped: 0, timeSec: 0, bestPct: 0, byTopic: {}, days: {} };
  }
  function getStats() {
    const s = loadJSON("psc_stats_v1", null);
    if (!s || typeof s !== "object") return defaultStats();
    const d = defaultStats();
    Object.keys(d).forEach(function (k) { if (s[k] == null) s[k] = d[k]; });
    if (!s.byTopic || typeof s.byTopic !== "object") s.byTopic = {};
    if (!s.days || typeof s.days !== "object") s.days = {};
    return s;
  }
  function saveStats(s) { localStorage.setItem("psc_stats_v1", JSON.stringify(s)); }
  function dayKey(ts) {
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addAttemptToStats(stats, att, qmap) {
    stats.tests++;
    if (att.mode === "mock") stats.mock++; else stats.practice++;
    stats.questions += att.total || 0;
    stats.correct += att.correctCount || 0;
    stats.wrong += att.wrongCount || 0;
    stats.skipped += att.skippedCount || 0;
    stats.timeSec += att.seconds || 0;
    if ((att.pct || 0) > (stats.bestPct || 0)) stats.bestPct = att.pct || 0;
    const dk = dayKey(att.submittedAt || Date.now());
    if (!stats.days[dk]) stats.days[dk] = { tests: 0, questions: 0, correct: 0 };
    stats.days[dk].tests++;
    stats.days[dk].questions += att.total || 0;
    stats.days[dk].correct += att.correctCount || 0;
    if (qmap) {
      (att.qids || []).forEach(function (qid) {
        const q = qmap[qid];
        if (!q) return;
        const slug = q.topic || "general";
        if (!stats.byTopic[slug]) stats.byTopic[slug] = { questions: 0, correct: 0, wrong: 0, skipped: 0 };
        const cell = stats.byTopic[slug];
        const ans = (att.answers || {})[qid] || {};
        cell.questions++;
        if (ans.result === "correct") cell.correct++;
        else if (ans.result === "wrong") cell.wrong++;
        else cell.skipped++;
      });
    }
  }
  function recordStats(att) {
    const qmap = {};
    bank().forEach(function (q) { qmap[q.id] = q; });
    const s = getStats();
    addAttemptToStats(s, att, qmap);
    saveStats(s);
  }
  function backfillStats() {
    if (localStorage.getItem("psc_stats_v1")) return;
    const list = getAttempts();
    if (!list.length) return;
    const qmap = {};
    bank().forEach(function (q) { qmap[q.id] = q; });
    const s = defaultStats();
    list.slice().reverse().forEach(function (att) { addAttemptToStats(s, att, qmap); });
    saveStats(s);
  }
  function streakDays(stats) {
    let count = 0;
    const d = new Date();
    if (!stats.days[dayKey(d.getTime())]) d.setDate(d.getDate() - 1);
    while (stats.days[dayKey(d.getTime())] && stats.days[dayKey(d.getTime())].tests > 0) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }
  function fmtMinutes(sec) {
    const m = Math.round((sec || 0) / 60);
    return state.lang === "en" ? m + " min" : m + " മിനിറ്റ്";
  }
  function renderProfile() {
    const p = getProfile();
    const s = getStats();
    const name = String(p.name || "").trim();
    const displayName = name || t("defaultName");
    const initial = displayName.charAt(0).toUpperCase() || "P";
    const answered = s.correct + s.wrong;
    const acc = answered ? Math.round((s.correct / answered) * 1000) / 10 : 0;
    const streak = streakDays(s);
    const since = new Date(p.createdAt || Date.now()).toLocaleDateString(state.lang === "ml" ? "ml-IN" : "en-IN", { year: "numeric", month: "long", day: "numeric" });
    const labelBySlug = {};
    topicsList().forEach(function (tp) { labelBySlug[tp.slug] = tp.label; });

    let progress = "";
    const slugs = Object.keys(s.byTopic).filter(function (k) { return s.byTopic[k] && s.byTopic[k].questions > 0; });
    slugs.sort(function (a, b) { return s.byTopic[b].questions - s.byTopic[a].questions; });
    if (!slugs.length) progress = '<div class="empty">' + esc(t("progressEmpty")) + '</div>';
    else {
      progress = '<div class="progress-list">';
      slugs.forEach(function (slug) {
        const cell = s.byTopic[slug];
        const done = cell.correct + cell.wrong;
        const pct = done ? Math.round((cell.correct / done) * 1000) / 10 : 0;
        progress += '<div class="progress-row">'
          + '  <div class="p-label">' + esc(topicIcon(slug)) + ' ' + esc(labelBySlug[slug] || prettySlug(slug))
          + '    <div class="p-detail">' + cell.correct + '/' + done + ' · ' + esc(t("statAccuracy")) + ' ' + pct + '%</div>'
          + '  </div>'
          + '  <div class="bar"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>'
          + '</div>';
      });
      progress += '</div>';
    }

    const attempts = getAttempts();
    let recent = "";
    if (!attempts.length) recent = '<div class="empty">' + esc(t("activityEmpty")) + '</div>';
    else {
      recent = '<div class="table-wrap"><table class="table"><thead><tr>'
        + '<th>' + esc(t("date")) + '</th><th>' + esc(t("mode")) + '</th><th>' + esc(t("marks")) + '</th><th>' + esc(t("percentage")) + '</th><th></th>'
        + '</tr></thead><tbody>';
      attempts.slice(0, 5).forEach(function (a) {
        recent += '<tr>'
          + '<td class="num">' + esc(new Date(a.submittedAt).toLocaleDateString(state.lang === "ml" ? "ml-IN" : "en-IN") + " " + new Date(a.submittedAt).toLocaleTimeString(state.lang === "ml" ? "ml-IN" : "en-IN", { hour: "2-digit", minute: "2-digit" })) + '</td>'
          + '<td>' + esc(a.mode === "mock" ? t("mockMode") : t("practiceMode")) + '</td>'
          + '<td class="num">' + a.score + ' / ' + a.total + '</td>'
          + '<td class="num">' + a.pct + '%</td>'
          + '<td class="num"><a class="btn btn-sm" href="#/result/' + esc(a.id) + '">' + esc(t("view")) + '</a></td>'
          + '</tr>';
      });
      recent += '</tbody></table></div>';
    }

    const html = ''
      + '<div class="page-head"><h1>' + esc(t("profileTitle")) + '</h1><p class="muted" style="margin:0">' + esc(t("profileLocal")) + '</p></div>'
      + '<div class="card">'
      + '  <div class="profile-head">'
      + '    <div class="avatar" aria-hidden="true">' + esc(initial) + '</div>'
      + '    <div style="flex:1;min-width:220px">'
      + '      <div style="font-size:17px;font-weight:700">' + esc(displayName) + '</div>'
      + '      <div class="muted small">' + esc(t("profileSince")) + ': ' + esc(since) + '</div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="profile-name-form" style="margin-top:16px">'
      + '    <div class="field" style="flex:1;min-width:220px;max-width:300px"><label for="profileName">' + esc(t("profileName")) + '</label>'
      + '    <input class="input" id="profileName" type="text" maxlength="40" placeholder="' + esc(t("profileNamePlaceholder")) + '" value="' + esc(name) + '"></div>'
      + '    <button type="button" class="btn btn-primary btn-sm" data-action="save-name" style="align-self:flex-end;margin-bottom:2px">' + esc(t("saveName")) + '</button>'
      + '  </div>'
      + (state.profileMsg ? '<div class="alert ok">' + esc(state.profileMsg) + '</div>' : '')
      + '</div>'
      + '<div class="card">'
      + '  <div class="score-grid" style="margin-top:0">'
      + '    <div class="score-cell"><strong>' + s.tests + '</strong><span>' + esc(t("statTests")) + '</span></div>'
      + '    <div class="score-cell"><strong>' + s.questions + '</strong><span>' + esc(t("statAnswered")) + '</span></div>'
      + '    <div class="score-cell ok"><strong>' + s.correct + '</strong><span>' + esc(t("right")) + '</span></div>'
      + '    <div class="score-cell bad"><strong>' + s.wrong + '</strong><span>' + esc(t("wrong")) + '</span></div>'
      + '    <div class="score-cell"><strong>' + acc + '%</strong><span>' + esc(t("statAccuracy")) + '</span></div>'
      + '    <div class="score-cell"><strong>' + esc(fmtMinutes(s.timeSec)) + '</strong><span>' + esc(t("statTime")) + '</span></div>'
      + '    <div class="score-cell"><strong>' + s.bestPct + '%</strong><span>' + esc(t("statBest")) + '</span></div>'
      + '    <div class="score-cell"><strong>' + streak + '</strong><span>' + esc(t("statStreak")) + '</span></div>'
      + '  </div>'
      + '</div>'
      + '<h2 class="section-title">' + esc(t("progressTitle")) + '</h2>'
      + '<div class="card">' + progress + '</div>'
      + '<h2 class="section-title">' + esc(t("activityTitle")) + '</h2>'
      + '<div class="card">' + recent + '</div>'
      + '<div class="btn-row" style="margin-top:16px">'
      + '  <a class="btn" href="#/history">' + esc(t("viewAll")) + '</a>'
      + '  <button type="button" class="btn btn-danger btn-sm" data-action="clear-profile">' + esc(t("clearProfile")) + '</button>'
      + '</div>';
    app.innerHTML = html;
  }

  /* ---------- offline, update and install (PWA) ---------- */
  let contentVer = "";
  let toastTimer = null;
  let installPrompt = null;
  const DATA_Q = "data/questions.json?v=15";
  const DATA_P = "data/papers.json?v=3";
  const DATA_V = "data/version.json";

  function versionStamp(v) {
    return v ? String(v.updated || "") + "|" + String(v.questions || "") + "|" + String(v.papers || "") : "";
  }
  function updateNet() {
    const bar = document.getElementById("netBar");
    const off = !navigator.onLine;
    document.body.classList.toggle("is-offline", off);
    if (!bar) return;
    bar.hidden = !off;
    bar.textContent = off ? t("offlineOn") : "";
  }
  function showToast(msg, withReload) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.innerHTML = '<span></span>' + (withReload ? ' <button type="button" class="btn btn-sm" data-action="reload-app">' + esc(t("reload")) + '</button>' : '');
    el.querySelector("span").textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, withReload ? 20000 : 4000);
  }
  function handDataToSW(url, resp) {
    if (!("serviceWorker" in navigator)) return;
    resp.arrayBuffer().then(function (buf) {
      navigator.serviceWorker.ready.then(function (reg) {
        const worker = reg.active || reg.waiting || reg.installing;
        if (worker) worker.postMessage({ type: "CACHE_RESPONSE", url: url, body: buf, contentType: "application/json; charset=utf-8" }, [buf]);
      }).catch(function () {});
    }).catch(function () {});
  }
  async function refreshContent() {
    if (!navigator.onLine) return;
    let v = null;
    try {
      const r = await fetch(DATA_V, { cache: "no-store" });
      if (r.ok) v = await r.json();
    } catch (e) { return; }
    if (!v) return;
    const stamp = versionStamp(v);
    if (contentVer && stamp === contentVer && v.questions === BASE.length) return;
    try {
      const qr = await fetch(DATA_Q, { cache: "reload" });
      if (!qr.ok) return;
      const data = await qr.json();
      BASE = Array.isArray(data) ? data : [];
      try {
        const pr = await fetch(DATA_P, { cache: "reload" });
        if (pr.ok) {
          const pd = await pr.json();
          PAPERS = Array.isArray(pd) ? pd : [];
          papersReady = true;
        }
      } catch (e) {}
      contentVer = stamp;
      if (!getActive()) route();
      showToast(t("contentUpdated"), false);
    } catch (e) {}
  }
  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      setInterval(function () { if (navigator.onLine) reg.update().catch(function () {}); }, 15 * 60 * 1000);
    }).catch(function () {});
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e.data && e.data.type === "PSC_SW_READY") refreshContent();
    });
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController) return;
      if (getActive() || location.hash.indexOf("#/test") === 0) showToast(t("updateReady"), true);
      else location.reload();
    });
  }
  function startPWA() {
    registerSW();
    updateNet();
    window.addEventListener("online", function () { updateNet(); refreshContent(); });
    window.addEventListener("offline", updateNet);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && navigator.onLine) refreshContent();
    });
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      installPrompt = e;
      const btn = document.getElementById("installBtn");
      if (btn) btn.hidden = false;
    });
    window.addEventListener("appinstalled", function () {
      installPrompt = null;
      const btn = document.getElementById("installBtn");
      if (btn) btn.hidden = true;
    });
    const installBtn = document.getElementById("installBtn");
    if (installBtn) {
      installBtn.addEventListener("click", async function () {
        if (!installPrompt) return;
        installPrompt.prompt();
        try { await installPrompt.userChoice; } catch (e) {}
        installPrompt = null;
        installBtn.hidden = true;
      });
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest('[data-action="reload-app"]')) location.reload();
    });
  }

  /* ---------- CSV handling ---------- */
  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [], field = "", inQ = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQ) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
        } else field += c;
      } else if (c === '"') inQ = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\r") { /* skip */ }
      else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
      else field += c;
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ""; }); });
  }

  function csvCell(v) {
    v = v == null ? "" : String(v);
    return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }

  function checkCSV(text, nextId) {
    const rows = parseCSV(text);
    if (!rows.length) return { empty: true, headerBad: false, rows: [], valid: 0, invalid: 0 };
    const header = rows[0].map(function (h) { return h.trim(); });
    const headerOk = header.length === HEADER_COLS.length && HEADER_COLS.every(function (h, i) { return h === header[i]; });
    if (!headerOk) return { empty: false, headerBad: true, rows: [], valid: 0, invalid: 0 };

    const existing = bank();
    const keys = new Set(existing.map(function (q) { return (q.subject || "") + "|" + (q.question_ml || "").trim(); }));
    const out = [];
    let id = nextId;
    let valid = 0, invalid = 0;

    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const errors = [];
      const get = function (name) {
        const idx = HEADER_COLS.indexOf(name);
        return idx === -1 ? "" : String(r[idx] == null ? "" : r[idx]).trim();
      };
      const type = get("question_type");
      if (!TYPE_SET.includes(type)) errors.push("question_type is not valid");
      const subject = get("subject_slug");
      if (!subject) errors.push("subject_slug is missing");
      const qml = get("question_ml");
      if (!qml) errors.push("question_ml is missing");
      const diffRaw = get("difficulty").toLowerCase();
      const difficulty = diffRaw || "medium";
      if (["easy", "medium", "hard"].indexOf(difficulty) === -1) errors.push("difficulty is not valid");
      const qnoRaw = get("source_question_no");
      let qno = null;
      if (qnoRaw) {
        if (!/^\d+$/.test(qnoRaw) || Number(qnoRaw) < 1) errors.push("source_question_no is not valid");
        else qno = Number(qnoRaw);
      }
      const yearRaw = get("source_year");
      if (yearRaw && !/^\d{4}$/.test(yearRaw)) errors.push("source_year is not valid");

      let options = [], correct = [], numericAnswer = null, tolerance = 0;

      if (CHOICE_TYPES.indexOf(type) !== -1) {
        let used = [];
        if (type === "true_false") {
          options = [
            { label: "A", ml: "ശരി", en: "True", correct: false },
            { label: "B", ml: "തെറ്റ്", en: "False", correct: false }
          ];
          used = ["A", "B"];
        } else {
          ["a", "b", "c", "d", "e"].forEach(function (lab) {
            const ml = get("option_" + lab + "_ml");
            if (ml) used.push(lab.toUpperCase());
            const en = get("option_" + lab + "_en");
            if (ml || en) options.push({ label: lab.toUpperCase(), ml: ml || en, en: en || "", correct: false });
          });
          ["A", "B", "C", "D"].forEach(function (lab) {
            if (used.indexOf(lab) === -1) errors.push("option " + lab + " is required");
          });
        }
        const ca = get("correct_answers").toUpperCase().split(";").map(function (x) { return x.trim(); }).filter(function (x) { return x !== ""; });
        if (!ca.length) errors.push("correct_answers is missing");
        if (type === "multiple_choice") {
          if (ca.length && ca.length < 2) errors.push("multiple_choice needs 2 or more correct answers");
        } else {
          if (ca.length && ca.length !== 1) errors.push("only one correct answer is allowed");
        }
        ca.forEach(function (lab) {
          if (used.indexOf(lab) === -1) errors.push("correct answer " + lab + " matches no option");
        });
        if (!errors.length) {
          correct = ca.slice();
          options.forEach(function (o) { o.correct = correct.indexOf(o.label) !== -1; });
        }
      } else if (type === "numeric") {
        const na = get("numeric_answer");
        if (!na) errors.push("numeric_answer is missing");
        else if (isNaN(Number(na))) errors.push("numeric_answer is not a number");
        else numericAnswer = Number(na);
        const tol = get("numeric_tolerance") || "0";
        if (isNaN(Number(tol))) errors.push("numeric_tolerance is not a number");
        else tolerance = Number(tol);
      }

      const dupKey = subject + "|" + qml;
      if (qml && keys.has(dupKey)) errors.push(t("duplicates"));

      const row = { line: i + 1, errors: errors, valid: errors.length === 0, question: null };
      if (!errors.length) {
        keys.add(dupKey);
        row.question = {
          id: id++,
          type: type,
          subject: subject,
          topic: get("topic_slug"),
          exam: get("exam_categories"),
          difficulty: difficulty,
          question_ml: qml,
          question_en: get("question_en"),
          explanation_ml: get("explanation_ml"),
          explanation_en: get("explanation_en"),
          options: options,
          correct: correct,
          numeric_answer: numericAnswer,
          numeric_tolerance: String(tolerance),
          source: get("source"),
          source_year: yearRaw,
          source_question_no: qno
        };
        valid++;
      } else {
        invalid++;
        row.preview = qml || get("question_en") || "";
      }
      out.push(row);
    }
    return { empty: false, headerBad: false, rows: out, valid: valid, invalid: invalid, nextId: id };
  }

  function handleFile(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    state.adminMsg = "";
    const reader = new FileReader();
    reader.onload = function () {
      const b = bank();
      const nextId = b.reduce(function (m, q) { return Math.max(m, q.id); }, 0) + 1;
      state.adminPreview = checkCSV(String(reader.result || ""), nextId);
      renderAdmin();
    };
    reader.readAsText(file, "utf-8");
  }

  function doImport() {
    const p = state.adminPreview;
    if (!p || !p.rows) return;
    const add = p.rows.filter(function (r) { return r.valid && r.question; }).map(function (r) { return r.question; });
    if (!add.length) { state.adminMsg = "bad|" + t("importNothing"); renderAdmin(); return; }
    const c = custom().concat(add);
    localStorage.setItem("psc_custom_v1", JSON.stringify(c));
    state.adminPreview = null;
    state.adminMsg = "ok|" + t("imported") + ": " + add.length;
    renderAdmin();
  }

  function downloadSample() {
    const q = BASE[0];
    let row = "";
    if (q) {
      const val = {};
      val.question_type = q.type; val.subject_slug = q.subject; val.topic_slug = q.topic; val.exam_categories = q.exam;
      val.difficulty = q.difficulty; val.question_ml = q.question_ml; val.question_en = q.question_en;
      val.explanation_ml = q.explanation_ml; val.explanation_en = q.explanation_en;
      (q.options || []).forEach(function (o) {
        const l = o.label.toLowerCase();
        val["option_" + l + "_ml"] = o.ml; val["option_" + l + "_en"] = o.en || "";
      });
      val.correct_answers = (q.correct || []).join(";");
      val.numeric_answer = q.numeric_answer == null ? "" : q.numeric_answer;
      val.numeric_tolerance = q.numeric_tolerance || "0";
      val.source = q.source || ""; val.source_year = q.source_year || ""; val.source_question_no = q.source_question_no || "";
      row = HEADER_COLS.map(function (h) { return csvCell(val[h]); }).join(",");
    }
    const content = "\uFEFF" + HEADER_COLS.join(",") + "\r\n" + row + "\r\n";
    const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "question-bank-sample.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- admin ---------- */
  function renderLocked() {
    app.innerHTML = ''
      + '<div class="page-head"><h1>' + esc(t("lockTitle")) + '</h1></div>'
      + '<div class="card" style="max-width:520px;margin:0 auto;text-align:center">'
      + '  <div class="set-icon" style="margin:0 auto 12px;width:54px;height:54px;font-size:24px">🔒</div>'
      + '  <p class="muted" style="margin-bottom:16px">' + esc(t("lockText")) + '</p>'
      + (state.ownerError ? '<div class="alert bad">' + esc(state.ownerError) + '</div>' : '')
      + '  <div class="field" style="text-align:left;max-width:300px;margin:0 auto"><label for="ownerInput">' + esc(t("ownerCode")) + '</label>'
      + '  <input type="password" class="input" id="ownerInput" autocomplete="off"></div>'
      + '  <div class="btn-row" style="justify-content:center;margin-top:16px">'
      + '    <button type="button" class="btn btn-primary" data-action="owner-unlock">' + esc(t("unlock")) + '</button>'
      + '    <a class="btn btn-ghost" href="#/">' + esc(t("goHome")) + '</a>'
      + '  </div>'
      + '</div>';
    const inp = document.getElementById("ownerInput");
    if (inp) inp.focus();
  }

  async function tryUnlock() {
    const el = document.getElementById("ownerInput");
    const code = el ? el.value.trim().toLowerCase() : "";
    const ok = OWNER_HASHES.indexOf(await sha256Hex(code)) !== -1;
    if (ok) {
      localStorage.setItem("psc_owner_v1", "1");
      state.ownerError = "";
      updateStatic();
      renderAdmin();
    } else {
      state.ownerError = t("wrongCode");
      renderLocked();
    }
  }

  function renderAdmin() {
    if (!isOwner()) { renderLocked(); return; }
    const b = bank();
    const customIds = new Set(custom().map(function (q) { return q.id; }));

    let html = ''
      + '<div class="page-head" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;justify-content:space-between">'
      + '  <div><h1>' + esc(t("adminTitle")) + '</h1>'
      + '  <p class="muted" style="margin:0">' + esc(t("adminText")) + '</p></div>'
      + '  <button type="button" class="btn btn-sm" data-action="lock-admin">🔒 ' + esc(t("lockBtn")) + '</button>'
      + '</div>'
      + '<div class="card">'
      + '  <h3 style="font-size:16px;margin-bottom:4px">' + esc(t("importTitle")) + '</h3>'
      + '  <p class="muted small">' + esc(t("importText")) + '</p>'
      + '  <div class="upload-box" style="margin-top:12px">'
      + '    <input type="file" id="csvFile" accept=".csv,text/csv">'
      + '  </div>'
      + '  <div class="btn-row" style="margin-top:12px">'
      + '    <button type="button" class="btn btn-sm" data-action="sample-csv">' + esc(t("sampleDownload")) + '</button>'
      + '  </div>';
    if (state.adminMsg) {
      const parts = state.adminMsg.split("|");
      html += '<div class="alert ' + (parts[0] === "ok" ? "ok" : "bad") + '">' + esc(parts[1] || "") + '</div>';
    }
    const p = state.adminPreview;
    if (p) {
      html += '<div class="preview">';
      if (p.headerBad) html += '<div class="alert bad">' + esc(t("csvHeaderBad")) + '</div>';
      else if (p.empty) html += '<div class="alert bad">' + esc(t("csvEmpty")) + '</div>';
      else {
        html += '<div class="preview-stats">'
          + '<span class="chip">' + esc(t("validRows")) + ': ' + p.valid + '</span>'
          + '<span class="chip ' + (p.invalid ? "red" : "") + '">' + esc(t("invalidRows")) + ': ' + p.invalid + '</span>'
          + (p.invalid === 0 ? '<span class="chip">' + esc(t("allRowsOk")) + '</span>' : '')
          + '</div>';
        const show = p.rows.slice(0, 60);
        html += '<div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("line")) + '</th><th>' + esc(t("status")) + '</th><th>' + esc(t("problem")) + '</th></tr></thead><tbody>';
        show.forEach(function (r) {
          const text = esc(r.question ? qText(r.question) : (r.preview || ""));
          html += '<tr><td class="num">' + r.line + '</td><td>' + (r.valid ? '<span class="chip">' + esc(t("valid")) + '</span>' : '<span class="chip red">' + esc(t("error")) + '</span>') + '</td><td class="qcell">'
            + (r.valid ? '<span class="muted small">' + text + '</span>' : '<strong class="small" style="color:var(--red);font-weight:600">' + esc(r.errors.join("; ")) + '</strong><div class="muted small">' + text + '</div>')
            + '</td></tr>';
        });
        html += '</tbody></table></div>';
        if (p.rows.length > show.length) html += '<p class="muted small">' + esc(t("showsOnly")) + '</p>';
        html += '<div class="btn-row" style="margin-top:12px"><button type="button" class="btn btn-primary" data-action="do-import"' + (p.valid ? "" : " disabled") + '>' + esc(t("importValid")) + (p.valid ? " (" + p.valid + ")" : "") + '</button></div>';
      }
      html += '</div>';
    }
    html += '</div>';

    // question list
    html += '<div class="card">'
      + '<h3 style="font-size:16px">' + esc(t("bankTitle")) + ' (' + b.length + ')</h3>'
      + '<div class="search-row">'
      + '  <input type="search" class="input" id="qSearch" placeholder="' + esc(t("searchPlaceholder")) + '" value="' + esc(state.adminSearch) + '" aria-label="' + esc(t("searchPlaceholder")) + '">'
      + (custom().length ? '<button type="button" class="btn btn-danger btn-sm" data-action="reset-custom">' + esc(t("resetCustom")) + '</button>' : '')
      + '</div>';

    if (!b.length) {
      html += '<div class="empty">' + esc(t("noQuestions")) + '</div>';
    } else {
      html += '<div class="table-wrap"><table class="table" id="qTable"><thead><tr>'
        + '<th>' + esc(t("idLabel")) + '</th><th>' + esc(t("typeLabel")) + '</th><th>' + esc(t("difficultyLabel")) + '</th><th>' + esc(t("question")) + '</th><th>' + esc(t("answerLabel")) + '</th><th></th>'
        + '</tr></thead><tbody>';
      b.forEach(function (q) {
        const search = (qText(q) + " " + (q.question_ml || "") + " " + (q.question_en || "") + " " + (q.subject || "") + " " + (q.topic || "")).toLowerCase();
        const ansTxt = q.type === "numeric" ? String(q.numeric_answer) : (q.correct || []).join(";");
        html += '<tr class="qrow" data-search="' + esc(search) + '">'
          + '<td class="num">' + q.id + '</td>'
          + '<td><span class="chip gray">' + esc(typeLabel(q.type)) + '</span></td>'
          + '<td><span class="chip ' + (q.difficulty === "hard" ? "amber" : q.difficulty === "medium" ? "" : "gray") + '">' + esc(diffLabel(q.difficulty)) + '</span></td>'
          + '<td class="qcell">' + esc(qText(q)) + '</td>'
          + '<td class="num"><strong>' + esc(ansTxt) + '</strong></td>'
          + '<td class="num">' + (customIds.has(q.id) ? '<button type="button" class="btn btn-sm btn-danger" data-action="del-q" data-id="' + q.id + '">✕</button>' : '') + '</td>'
          + '</tr>';
      });
      html += '</tbody></table></div><p class="muted small" id="qEmpty" style="display:none;margin:14px 0 0">' + esc(t("bankEmpty")) + '</p>';
    }
    html += '</div>';
    app.innerHTML = html;

    const searchEl = document.getElementById("qSearch");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        state.adminSearch = searchEl.value;
        const term = state.adminSearch.trim().toLowerCase();
        let shown = 0;
        document.querySelectorAll("#qTable tbody tr.qrow").forEach(function (tr) {
          const ok = !term || (tr.dataset.search || "").indexOf(term) !== -1;
          tr.style.display = ok ? "" : "none";
          if (ok) shown++;
        });
        const empty = document.getElementById("qEmpty");
        if (empty) empty.style.display = shown ? "none" : "";
      });
    }
  }

  /* ---------- events ---------- */
  app.addEventListener("click", async function (e) {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    if (action === "owner-unlock") { await tryUnlock(); return; }
    if (action === "lock-admin") { localStorage.removeItem("psc_owner_v1"); state.ownerError = ""; updateStatic(); renderLocked(); return; }
    if (action === "start-test") { startTest(el.dataset.mode); return; }
    if (action === "pick") { pickOption(el.dataset.label); return; }
    if (action === "check-numeric") { checkNumeric(); return; }
    if (action === "prev") { const a = getActive(); if (a) goTo(a.index - 1); return; }
    if (action === "next") { const a = getActive(); if (a) goTo(a.index + 1); return; }
    if (action === "goto") { goTo(Number(el.dataset.index)); return; }
    if (action === "submit") { if (window.confirm(t("confirmSubmit"))) finishTest(); return; }
    if (action === "clear-history") {
      if (window.confirm(t("clearConfirm"))) { saveAttempts([]); renderHistory(); }
      return;
    }
    if (action === "save-name") {
      const inp = document.getElementById("profileName");
      const p = getProfile();
      p.name = inp ? inp.value.trim().slice(0, 40) : "";
      if (!p.createdAt) p.createdAt = Date.now();
      saveProfile(p);
      state.profileMsg = t("nameSaved");
      renderProfile();
      return;
    }
    if (action === "clear-profile") {
      if (window.confirm(t("clearProfileConfirm"))) {
        localStorage.removeItem("psc_profile_v1");
        localStorage.removeItem("psc_stats_v1");
        localStorage.removeItem("psc_attempts_v1");
        state.profileMsg = t("dataCleared");
        renderProfile();
      }
      return;
    }
    if (action === "sample-csv") { downloadSample(); return; }
    if (action === "do-import") { doImport(); return; }
    if (action === "reset-custom") {
      if (window.confirm(t("resetConfirm"))) {
        localStorage.removeItem("psc_custom_v1");
        state.adminMsg = "";
        renderAdmin();
      }
      return;
    }
    if (action === "del-q") {
      const id = Number(el.dataset.id);
      const list = custom().filter(function (q) { return q.id !== id; });
      localStorage.setItem("psc_custom_v1", JSON.stringify(list));
      state.adminMsg = "ok|" + t("questionDeleted");
      renderAdmin();
      return;
    }
  });

  app.addEventListener("change", function (e) {
    if (e.target && e.target.id === "csvFile") handleFile(e.target);
  });

  app.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.id === "ownerInput") {
      e.preventDefault();
      tryUnlock();
    }
  });

  document.getElementById("langBtn").addEventListener("click", function () {
    setLang(state.lang === "ml" ? "en" : "ml");
  });

  window.addEventListener("hashchange", route);

  /* ---------- boot ---------- */
  updateStatic();
  startPWA();
  (async function boot() {
    const vp = fetch(DATA_V, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    try {
      const qr = await fetch(DATA_Q);
      if (!qr.ok) throw new Error("questions");
      handDataToSW("data/questions.json", qr.clone());
      const data = await qr.json();
      BASE = Array.isArray(data) ? data : [];
    } catch (e) { BASE = []; }
    try {
      const pr = await fetch(DATA_P);
      if (pr.ok) {
        handDataToSW("data/papers.json", pr.clone());
        const pd = await pr.json();
        PAPERS = Array.isArray(pd) ? pd : [];
      }
    } catch (e) { PAPERS = []; }
    papersReady = true;
    const v = await vp;
    if (v) contentVer = versionStamp(v);
    backfillStats();
    route();
  })();
})();
