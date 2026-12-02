"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type UILanguage = "en" | "ta";

// ─── Comprehensive translation dictionary ───────────────────────────────────
export const UI_STRINGS = {
  // Brand
  appName: { en: "Wellspring", ta: "உயிரூற்று" },
  appTagline: { en: "Discover the Living Word.", ta: "ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள்." },

  // Nav & common
  home: { en: "Home", ta: "முகப்பு" },
  bibleReader: { en: "Bible", ta: "வேதாகமம்" },
  search: { en: "Search", ta: "தேடல்" },
  assistant: { en: "AI Assistant", ta: "AI உதவியாளர்" },
  study: { en: "Study", ta: "படிப்பு" },
  about: { en: "About", ta: "பற்றி" },
  readBible: { en: "Read Bible", ta: "வேத வாசிப்பு" },
  startReading: { en: "Start Reading Bible", ta: "வேத வாசிப்பைத் தொடங்குக" },
  openNavMenu: { en: "Open navigation menu", ta: "மெனு திற" },
  closeNavMenu: { en: "Close navigation menu", ta: "மெனு மூடு" },

  // Home page
  heroTaglineEn: { en: "Bilingual Scripture Foundation", ta: "இருமொழி வேத தளம்" },
  heroDesc: {
    en: "A comprehensive bilingual study portal harmonizing the World English Bible (WEB) and the பரிசுத்த வேதாகமம் (Tamil Bible). Synchronized reading, instant cross-linguistic search, personal study, and an AI-powered assistant.",
    ta: "உலக ஆங்கில வேதாகமம் (WEB) மற்றும் பரிசுத்த வேதாகமம் (Tamil Bible) ஆகியவற்றை இணைத்து, இணைவான வாசிப்பு, உடனடி தேடல், தனிப்பட்ட படிப்பு மற்றும் AI உதவியாளரை வழங்கும் விரிவான இருமொழி வேத ஆய்வு தளம்.",
  },
  aiAssistantCta: { en: "AI Bible Assistant", ta: "AI வேத உதவியாளர்" },
  searchScripture: { en: "Search Scripture", ta: "வேதம் தேடுக" },
  booksLabel: { en: "Books", ta: "புத்தகங்கள்" },
  chaptersLabel: { en: "Chapters", ta: "அதிகாரங்கள்" },
  versesLabel: { en: "Verses", ta: "வசனங்கள்" },
  languagesLabel: { en: "Languages", ta: "மொழிகள்" },
  exploreTitle: { en: "Explore Scripture & Study Tools", ta: "வேத ஆய்வு கருவிகள் & வசதிகள்" },
  exploreDesc: {
    en: "Dedicated features designed for deep biblical reading, question inquiry, and personal reflection.",
    ta: "ஆழமான வேத வாசிப்பு, கேள்விகள் மற்றும் தனிப்பட்ட சிந்தனைக்கு அர்ப்பணிக்கப்பட்ட வசதிகள்.",
  },
  readerCardTitle: { en: "Bilingual Bible Reader", ta: "இருமொழி வேத வாசிப்பான்" },
  readerCardDesc: {
    en: "Read all 66 Old and New Testament books with 4 viewing modes: Parallel, Interleaved, English Only, or Tamil Only. Includes chapter-by-chapter navigation.",
    ta: "பழைய மற்றும் புதிய ஏற்பாட்டின் 66 புத்தகங்களை 4 பார்வை முறைகளில் படிக்கலாம். அதிகார வழிசெலுத்தல் உள்ளடங்கும்.",
  },
  readGenesis1: { en: "Read Genesis 1", ta: "ஆதியாகமம் 1 படிக்க" },
  assistantCardTitle: { en: "AI Bible Assistant", ta: "AI வேத உதவியாளர்" },
  assistantCardDesc: {
    en: "Ask natural-language questions, indirect descriptions, character inquiries, or theological topics. Returns direct answers and authentic bilingual verses.",
    ta: "இயல்பான மொழியில் கேள்விகள், மறைமுகமான விளக்கங்கள் அல்லது இறையியல் தலைப்புகளைக் கேளுங்கள். நேரடி விடைகள் மற்றும் அசல் இருமொழி வசனங்கள் கிடைக்கும்.",
  },
  askBibleQuestion: { en: "Ask Bible Questions", ta: "வேதக் கேள்விகள் கேளுங்கள்" },
  searchCardTitle: { en: "Scripture Search", ta: "வேத தேடல்" },
  searchCardDesc: {
    en: "Lookup verses by reference or search English and Tamil text by keywords with Testament and Book filters.",
    ta: "வசன குறிப்பு அல்லது ஆங்கில, தமிழ் சொற்கள் மூலம் வசனங்களை உடனடியாக தேடலாம்.",
  },
  searchVerses: { en: "Search Verses", ta: "வசனங்கள் தேடுக" },
  studyCardTitle: { en: "Personal Study", ta: "தனிப்பட்ட படிப்பு" },
  studyCardDesc: {
    en: "Organize your study with saved bookmarks, multi-color verse highlighting, and verse-specific study notes saved locally.",
    ta: "சேமித்த புக்மார்க்குகள், பல-நிற வசன முன்னிலைப்படுத்தல் மற்றும் வசன-குறிப்பிட்ட படிப்பு குறிப்புகளுடன் உங்கள் படிப்பை ஒழுங்கமைக்கலாம்.",
  },
  viewBookmarksNotes: { en: "View Bookmarks & Notes", ta: "புக்மார்க்கள் & குறிப்புகள் காண்க" },
  authenticSources: { en: "Authentic Scripture Sources:", ta: "உண்மையான வேத ஆதாரங்கள்:" },

  // Verse of the day
  verseOfDay: { en: "Verse of the Day", ta: "இன்றைய வசனம்" },
  loadingVerse: { en: "Verse of the Day is currently loading.", ta: "இன்றைய வசனம் ஏற்றுகிறது." },
  openBibleReader: { en: "Open Bible Reader →", ta: "வேத வாசிப்பான் திற →" },
  copyVerse: { en: "Copy", ta: "நகலெடு" },
  copied: { en: "Copied!", ta: "நகலெடுக்கப்பட்டது!" },
  shareVerse: { en: "Share", ta: "பகிர்" },

  // Bible index
  canonicalScriptures: { en: "Canonical Scriptures", ta: "நியமன வேதாகமம்" },
  holyBible: { en: "Holy Bible", ta: "பரிசுத்த வேதாகமம்" },
  bibleIndexDesc: {
    en: "Select any book from the Old Testament or New Testament to begin reading with synchronized bilingual text.",
    ta: "பழைய ஏற்பாடு அல்லது புதிய ஏற்பாட்டிலிருந்து எந்த புத்தகத்தையும் தேர்ந்தெடுத்து, ஒத்திசைவான இருமொழி உரையுடன் வாசிக்கத் தொடங்குங்கள்.",
  },
  oldTestament: { en: "Old Testament", ta: "பழைய ஏற்பாடு" },
  newTestament: { en: "New Testament", ta: "புதிய ஏற்பாடு" },
  readCh1: { en: "Read Ch 1", ta: "அதி 1 படிக்க" },
  chs: { en: "chs", ta: "அதி" },
  booksCount39: { en: "39 Books", ta: "39 புத்தகங்கள்" },
  booksCount27: { en: "27 Books", ta: "27 புத்தகங்கள்" },

  // Bible reader
  parallel: { en: "Parallel", ta: "இருமொழி" },
  interleaved: { en: "Interleaved", ta: "வரிசை" },
  englishOnly: { en: "English", ta: "ஆங்கிலம்" },
  tamilOnly: { en: "Tamil", ta: "தமிழ்" },
  chapter: { en: "Chapter", ta: "அதிகாரம்" },
  ch: { en: "Ch", ta: "அதி" },
  chapterDropdown: { en: "Chapter:", ta: "அதிகாரம்:" },
  books: { en: "Books ▾", ta: "நூல்கள் ▾" },
  prev: { en: "Prev", ta: "முந்தைய" },
  next: { en: "Next", ta: "அடுத்த" },
  top: { en: "Top", ta: "மேலே" },
  start: { en: "Start", ta: "ஆரம்பம்" },
  end: { en: "End", ta: "முடிவு" },
  otLabel: { en: "Old Testament • பழைய ஏற்பாடு", ta: "பழைய ஏற்பாடு • Old Testament" },
  ntLabel: { en: "New Testament • புதிய ஏற்பாடு", ta: "புதிய ஏற்பாடு • New Testament" },
  noVersesFound: {
    en: "No verses found for this chapter.",
    ta: "இந்த அதிகாரத்திற்கான வசனங்கள் கிடைக்கவில்லை.",
  },
  browseAllBooks: { en: "Browse All Books", ta: "அனைத்து நூல்களையும் காண்க" },
  clickToSwitch: { en: "Click to switch book or chapter", ta: "புத்தகம் அல்லது அதிகாரம் மாற்ற தட்டவும்" },
  decreaseText: { en: "Smaller text size", ta: "சிறிய எழுத்து அளவு" },
  increaseText: { en: "Larger text size", ta: "பெரிய எழுத்து அளவு" },
  verses: { en: "Verses", ta: "வசனங்கள்" },

  // VerseCard
  addNote: { en: "Add note", ta: "குறிப்பு சேர்க்க" },
  editNote: { en: "Edit note", ta: "குறிப்பு திருத்த" },
  highlightVerse: { en: "Highlight verse", ta: "வசனம் முன்னிலைப்படுத்து" },
  bookmarkVerse: { en: "Bookmark", ta: "புக்மார்க்" },
  removeBookmark: { en: "Remove bookmark", ta: "புக்மார்க் நீக்கு" },
  copyBilingual: { en: "Copy bilingual verse", ta: "இருமொழி வசனம் நகலெடு" },
  copyAction: { en: "Copy", ta: "நகலெடு" },
  copiedAction: { en: "✓ Copied", ta: "✓ நகலெடுக்கப்பட்டது" },

  // BookChapterModal
  selectScripture: { en: "Select Scripture", ta: "வேதப் பகுதி தேர்ந்தெடு" },
  choose66Books: {
    en: "Choose from 66 Books across Old & New Testaments",
    ta: "பழைய மற்றும் புதிய ஏற்பாட்டின் 66 புத்தகங்களிலிருந்து தேர்ந்தெடுக்கவும்",
  },
  searchBook: { en: "Search book...", ta: "புத்தகம் தேடுக..." },
  noBooksFound: { en: "No matching books found.", ta: "பொருந்தும் புத்தகங்கள் இல்லை." },
  selectBookToView: { en: "Select a book to view chapters", ta: "அதிகாரங்களைப் பார்க்க புத்தகத்தைத் தேர்ந்தெடுக்கவும்" },
  reading: { en: "Reading", ta: "வாசிக்கிறது" },
  chaptersCount: { en: "Chapters", ta: "அதிகாரங்கள்" },
  close: { en: "Close", ta: "மூடு" },
  otTestament: { en: "Old Testament", ta: "பழைய ஏற்பாடு" },
  ntTestament: { en: "New Testament", ta: "புதிய ஏற்பாடு" },

  // NoteModal
  personalNote: { en: "Personal Study Note", ta: "தனிப்பட்ட படிப்பு குறிப்பு" },
  yourInsights: { en: "Your Insights & Reflections:", ta: "உங்கள் சிந்தனைகள் & பிரதிபலிப்புகள்:" },
  notePlaceholder: {
    en: "Write your study notes, reflections, or insights on this verse...",
    ta: "இந்த வசனத்தில் உங்கள் படிப்பு குறிப்புகள், சிந்தனைகள் அல்லது உள்ளுணர்வுகளை எழுதுங்கள்...",
  },
  saveNote: { en: "Save Note", ta: "குறிப்பு சேமி" },
  deleteNote: { en: "Delete Note", ta: "குறிப்பு நீக்கு" },
  cancel: { en: "Cancel", ta: "ரத்து செய்" },
  deleteNoteConfirm: {
    en: "Delete this personal study note?",
    ta: "இந்த தனிப்பட்ட படிப்பு குறிப்பை நீக்கவா?",
  },

  // Search page
  scriptureInquiry: { en: "Scripture Inquiry", ta: "வேத விசாரணை" },
  bibleSearchEngine: { en: "Bible Search Engine", ta: "வேத தேடல் இயந்திரம்" },
  searchDesc: {
    en: 'Search 31,106 verses across all 66 books by direct reference or keyword in English and Tamil.',
    ta: '66 புத்தகங்களில் உள்ள 31,106 வசனங்களை நேரடி குறிப்பு அல்லது ஆங்கில, தமிழ் சொற்கள் மூலம் தேடலாம்.',
  },
  searchPlaceholder: {
    en: "Search reference (e.g. John 3:16) or keyword (e.g. love, ஒளி)...",
    ta: "வசன குறிப்பு (உதா: John 3:16) அல்லது சொல் (உதா: அன்பு, love) தேடுக...",
  },
  searching: { en: "Searching...", ta: "தேடுகிறது..." },
  searchBtn: { en: "Search", ta: "தேடு" },
  testament: { en: "Testament:", ta: "ஏற்பாடு:" },
  bookLabel: { en: "Book:", ta: "புத்தகம்:" },
  allTestaments: { en: "All Testaments", ta: "முழு வேதாகமம்" },
  allBooks: { en: "All Books", ta: "அனைத்து புத்தகங்கள்" },
  tryLabel: { en: "Try:", ta: "முயற்சி:" },
  directReference: { en: "Direct Reference", ta: "நேரடி குறிப்பு" },
  searchingScripture: { en: "Searching sacred scriptures...", ta: "புனித வேதாகமத்தில் தேடுகிறது..." },
  noMatchingVerses: { en: "No matching verses found", ta: "பொருந்தும் வசனங்கள் இல்லை" },
  noMatchDesc: {
    en: "Please check your spelling, try broader keywords, or ensure the testament and book filters include your target scripture.",
    ta: "உங்கள் எழுத்துப்பிழையை சரிபார்க்கவும், பரந்த சொற்களை முயற்சிக்கவும், அல்லது ஏற்பாடு மற்றும் புத்தக வடிகட்டிகளில் உங்கள் வசனம் உள்ளதை உறுதிசெய்யவும்.",
  },
  readyToSearch: { en: "Ready to Search Sacred Scriptures", ta: "புனித வேதாகமத்தைத் தேட தயார்" },
  readContext: { en: "Read Context →", ta: "சூழல் படிக்க →" },
  englishWEB: { en: "English (WEB)", ta: "ஆங்கிலம் (WEB)" },
  searchError: {
    en: "An error occurred during search. Please check your connection and try again.",
    ta: "தேடலின்போது பிழை ஏற்பட்டது. உங்கள் இணைப்பை சரிபார்க்கவும்.",
  },

  // AI Assistant page
  intelligentAssistant: { en: "Intelligent Scripture Assistant", ta: "வேத நுண்ணறிவு உதவியாளர்" },
  aiAssistantTitle: { en: "AI Bible Assistant", ta: "AI வேத உதவியாளர்" },
  aiAssistantDesc: {
    en: "Ask any question about biblical characters, events, indirect clues, or theological teachings in English or Tamil. Answers are grounded in the authentic 66 canonical books.",
    ta: "வேத நபர்கள், நிகழ்வுகள், மறைமுக குறிப்புகள் அல்லது இறையியல் போதனைகள் பற்றி ஆங்கிலம் அல்லது தமிழில் கேளுங்கள். விடைகள் 66 நியமன புத்தகங்களை அடிப்படையாகக் கொண்டவை.",
  },
  answerLanguage: { en: "Answer Language:", ta: "விடை மொழி:" },
  english: { en: "English", ta: "ஆங்கிலம்" },
  tamil: { en: "Tamil", ta: "தமிழ்" },
  bilingual: { en: "Bilingual", ta: "இருமொழி" },
  clearChat: { en: "Clear Chat", ta: "உரையாடல் அழி" },
  welcomeTitle: {
    en: "Understand Indirect Questions & Deep Biblical Concepts",
    ta: "மறைமுக கேள்விகள் & ஆழமான வேத கருத்துகளை புரிந்துகொள்ளுங்கள்",
  },
  welcomeDesc: {
    en: "Unlike simple keyword search, the AI Assistant recognizes who or what you are describing, finds the exact verses, and provides biblical context.",
    ta: "எளிய சொல் தேடலைப் போலல்லாமல், AI உதவியாளர் நீங்கள் விவரிப்பதை அடையாளம் கண்டு, சரியான வசனங்களை கண்டறிந்து, வேத சூழலை வழங்கும்.",
  },
  tapExample: { en: "Tap an example question to try immediately:", ta: "உடனடியாக முயற்சிக்க ஒரு எடுத்துக்காட்டு கேள்வியைத் தட்டவும்:" },
  yourQuestion: { en: "Your Question", ta: "உங்கள் கேள்வி" },
  biblicalAIAssistant: { en: "Biblical AI Assistant", ta: "வேத AI உதவியாளர்" },
  directAnswer: { en: "Direct Answer", ta: "நேரடி விடை" },
  biblicalContext: { en: "Biblical Context & Significance", ta: "வேத சூழல் & முக்கியத்துவம்" },
  theologicalInsight: { en: "Theological Insight / Contextual Note:", ta: "இறையியல் நுண்ணறிவு / சூழல் குறிப்பு:" },
  scriptureCitations: { en: "Scripture Citations:", ta: "வேத மேற்கோள்கள்:" },
  verifiedScripture: { en: "Verified Scripture from Database", ta: "தரவுத்தளத்திலிருந்து சரிபார்க்கப்பட்ட வேத வசனங்கள்" },
  groundedInSupabase: { en: "✓ Grounded in Supabase", ta: "✓ Supabase-ல் உறுதிப்படுத்தப்பட்டது" },
  readFullChapter: { en: "Read Full Chapter →", ta: "முழு அதிகாரம் படிக்க →" },
  consultingScripture: {
    en: "Consulting Sacred Scripture & Retrieving Grounded Verses...",
    ta: "புனித வேதாகமத்தை ஆலோசித்து வசனங்களை பெறுகிறது...",
  },
  dismiss: { en: "Dismiss", ta: "தள்ளிவை" },
  askPlaceholderEn: {
    en: "Ask any Bible question... (e.g. Who denied Jesus three times?)",
    ta: "வேதாகமக் கேள்வியைக் கேளுங்கள்... (உதா: இயேசுவை மறுதலித்தது யார்?)",
  },
  ask: { en: "Ask", ta: "கேளு" },

  // Study page
  personalVault: { en: "Personal Scripture Vault", ta: "தனிப்பட்ட வேத இருப்பு" },
  studyDashboard: { en: "Study Dashboard", ta: "படிப்பு டாஷ்போர்டு" },
  studyDashboardDesc: {
    en: "Your saved bookmarks, color-coded highlights, and personal reflections — preserved securely in your browser session.",
    ta: "சேமித்த புக்மார்க்குகள், வண்ண குறியீட்டு முன்னிலைப்படுத்தல்கள் மற்றும் தனிப்பட்ட சிந்தனைகள் — உங்கள் உலாவியில் பாதுகாப்பாக பாதுகாக்கப்பட்டுள்ளன.",
  },
  bookmarksTab: { en: "🔖 Bookmarks", ta: "🔖 புக்மார்க்கள்" },
  highlightsTab: { en: "✨ Highlights", ta: "✨ முன்னிலைப்படுத்தல்கள்" },
  notesTab: { en: "📝 Notes", ta: "📝 குறிப்புகள்" },
  noBookmarks: { en: "No Bookmarks Saved Yet", ta: "புக்மார்க்கள் இன்னும் சேமிக்கப்படவில்லை" },
  noBookmarksDesc: {
    en: "While reading in the Bible Reader, tap the bookmark icon on any verse to save it to your personal vault for quick access.",
    ta: "வேத வாசிப்பானில் படிக்கும்போது, எந்த வசனத்திலும் புக்மார்க் ஐகானை தட்டி உங்கள் தனிப்பட்ட இருப்பில் சேமிக்கவும்.",
  },
  noHighlights: { en: "No Highlights Saved Yet", ta: "முன்னிலைப்படுத்தல்கள் இன்னும் சேமிக்கப்படவில்லை" },
  noHighlightsDesc: {
    en: "While reading in the Bible Reader, tap the palette icon on any verse to apply one of 5 royal accent colors (Gold, Emerald, Amber, Rose, Sky).",
    ta: "வேத வாசிப்பானில் படிக்கும்போது, 5 அரச வண்ணங்களில் ஒன்றை பயன்படுத்த வண்ண ஐகானை தட்டவும்.",
  },
  noNotes: { en: "No Notes Added Yet", ta: "குறிப்புகள் இன்னும் சேர்க்கப்படவில்லை" },
  noNotesDesc: {
    en: "While reading in the Bible Reader, tap the note icon on any verse to write your reflections and study insights.",
    ta: "வேத வாசிப்பானில் படிக்கும்போது, உங்கள் சிந்தனைகளை எழுத குறிப்பு ஐகானை தட்டவும்.",
  },
  openBibleReaderLink: { en: "Open Bible Reader →", ta: "வேத வாசிப்பான் திற →" },
  removeAction: { en: "Remove", ta: "நீக்கு" },
  readAction: { en: "Read", ta: "படிக்க" },
  editAction: { en: "Edit", ta: "திருத்து" },
  deleteAction: { en: "Delete", ta: "நீக்கு" },
  myReflection: { en: "My Reflection", ta: "எனது சிந்தனை" },

  // About page
  heritageArchitecture: { en: "Heritage & Architecture", ta: "திட்டம் & தரவுகள்" },
  aboutTitle: { en: "About Wellspring", ta: "உயிரூற்று பற்றி" },
  missionTitle: { en: "Mission & Theological Integrity", ta: "நோக்கம் & இறையியல் நேர்மை" },
  verifiedMetrics: { en: "Verified Database Metrics", ta: "சரிபார்க்கப்பட்ட தரவுத்தள விவரங்கள்" },
  canonicalBooksLabel: { en: "Canonical Books", ta: "நியமன புத்தகங்கள்" },
  completeChapters: { en: "Complete Chapters", ta: "முழுமையான அதிகாரங்கள்" },
  genesisToRevelation: { en: "Genesis to Revelation", ta: "ஆதியாகமம் முதல் வெளிப்படுத்தல் வரை" },
  bilingualVerses: { en: "Bilingual Verses", ta: "இருமொழி வசனங்கள்" },
  exact1to1: { en: "Exact 1:1 Parity", ta: "சரியான 1:1 சமநிலை" },
  dataVerified: { en: "Data Verified", ta: "தரவு சரிபார்க்கப்பட்டது" },
  attributions: { en: "Scripture Dataset Attributions", ta: "மூலத்தரவு உரிமங்கள்" },
  techStack: { en: "Technology Stack & Architecture", ta: "தொழில்நுட்ப கட்டமைப்பு" },
  beginGenesis: { en: "Begin Reading with Genesis 1", ta: "ஆதியாகமம் 1-ஐ படிக்கத் தொடங்குங்கள்" },

  // Footer
  navigation: { en: "Navigation", ta: "வழிசெலுத்தல்" },
  scriptureSources: { en: "Scripture Sources", ta: "வேத ஆதாரங்கள்" },
  footerDesc: {
    en: "Wellspring — Discover the Living Word. A reverent Scripture study platform featuring the World English Bible (WEB) and Tamil Bible across all 66 canonical books.",
    ta: "உயிரூற்று — ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள். 66 நியமன புத்தகங்களை உள்ளடக்கிய பரிசுத்த வேதாகம ஆய்வு தளம்.",
  },
  homeFooter: { en: "Home", ta: "முகப்பு" },
  bibleReaderFooter: { en: "Bible Reader", ta: "வேத வாசிப்பான்" },
  aiAssistantFooter: { en: "AI Bible Assistant", ta: "AI வேத உதவியாளர்" },
  searchFooter: { en: "Search Scripture", ta: "வேத தேடல்" },
  studyFooter: { en: "Personal Study", ta: "தனிப்பட்ட படிப்பு" },
  aboutFooter: { en: "About Project", ta: "திட்டம் பற்றி" },
  allRightsReserved: { en: "All Rights Reserved.", ta: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டுள்ளன." },

  // Error / generic
  connectionError: {
    en: "Failed to contact the Bible Assistant.",
    ta: "வேத உதவியாளரை தொடர்பு கொள்ள முடியவில்லை.",
  },
} as const;

export type TranslationKey = keyof typeof UI_STRINGS;

interface LanguageContextType {
  language: UILanguage;
  setLanguage: (lang: UILanguage) => void;
  toggleLanguage: () => void;
  /** Simple inline string pair translation */
  t: (en: string, ta: string) => string;
  /** Key-based translation from the centralized dictionary */
  tr: (key: TranslationKey) => string;
  /** Whether the component has mounted (use to suppress hydration mismatch) */
  mounted: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = "wellspring_ui_language_v1";
const LEGACY_LANGUAGE_STORAGE_KEY = "bkh_ui_language_v1";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Always start with "en" on server; hydrate from localStorage on client mount
  const [language, setLanguageState] = useState<UILanguage>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Safe localStorage read on client only — avoids SSR/hydration mismatch
    try {
      const stored =
        localStorage.getItem(LANGUAGE_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_LANGUAGE_STORAGE_KEY);
      if (stored === "en" || stored === "ta") {
        setLanguageState(stored);
      }
    } catch {
      // Private browsing or quota exceeded — ignore silently
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: UILanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      localStorage.setItem(LEGACY_LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ta" : "en");
  };

  /** Inline string pair translation — returns en during SSR to avoid hydration mismatch */
  const t = (en: string, ta: string): string => {
    if (!mounted) return en;
    return language === "ta" ? ta : en;
  };

  /** Key-based translation from the centralized UI_STRINGS dictionary */
  const tr = (key: TranslationKey): string => {
    const entry = UI_STRINGS[key] as { en: string; ta: string } | undefined;
    if (!entry) return key as string;
    if (!mounted) return entry.en;
    return language === "ta" ? entry.ta : entry.en;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tr, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
