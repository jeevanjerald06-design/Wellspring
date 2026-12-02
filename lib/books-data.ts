export interface CanonicalBookMeta {
  id: string;
  order: number;
  testament: "OT" | "NT";
  nameEn: string;
  nameTa: string;
  chapters: number;
  usfm: string;
}

export const CANONICAL_BOOKS: CanonicalBookMeta[] = [
  // Old Testament (39 books)
  { id: "GEN", order: 1, testament: "OT", nameEn: "Genesis", nameTa: "ஆதியாகமம்", chapters: 50, usfm: "01_GENTAM.usfm" },
  { id: "EXO", order: 2, testament: "OT", nameEn: "Exodus", nameTa: "யாத்திராகமம்", chapters: 40, usfm: "02_EXOTAM.usfm" },
  { id: "LEV", order: 3, testament: "OT", nameEn: "Leviticus", nameTa: "லேவியராகமம்", chapters: 27, usfm: "03_LEVTAM.usfm" },
  { id: "NUM", order: 4, testament: "OT", nameEn: "Numbers", nameTa: "எண்ணாகமம்", chapters: 36, usfm: "04_NUMTAM.usfm" },
  { id: "DEU", order: 5, testament: "OT", nameEn: "Deuteronomy", nameTa: "உபாகமம்", chapters: 34, usfm: "05_DEUTAM.usfm" },
  { id: "JOS", order: 6, testament: "OT", nameEn: "Joshua", nameTa: "யோசுவா", chapters: 24, usfm: "06_JOSTAM.usfm" },
  { id: "JDG", order: 7, testament: "OT", nameEn: "Judges", nameTa: "நியாயாதிபதிகள்", chapters: 21, usfm: "07_JDGTAM.usfm" },
  { id: "RUT", order: 8, testament: "OT", nameEn: "Ruth", nameTa: "ரூத்", chapters: 4, usfm: "08_RUTTAM.usfm" },
  { id: "1SA", order: 9, testament: "OT", nameEn: "1 Samuel", nameTa: "1 சாமுவேல்", chapters: 31, usfm: "09_1SATAM.usfm" },
  { id: "2SA", order: 10, testament: "OT", nameEn: "2 Samuel", nameTa: "2 சாமுவேல்", chapters: 24, usfm: "10_2SATAM.usfm" },
  { id: "1KI", order: 11, testament: "OT", nameEn: "1 Kings", nameTa: "1 இராஜாக்கள்", chapters: 22, usfm: "11_1KITAM.usfm" },
  { id: "2KI", order: 12, testament: "OT", nameEn: "2 Kings", nameTa: "2 இராஜாக்கள்", chapters: 25, usfm: "12_2KITAM.usfm" },
  { id: "1CH", order: 13, testament: "OT", nameEn: "1 Chronicles", nameTa: "1 நாளாகமம்", chapters: 29, usfm: "13_1CHTAM.usfm" },
  { id: "2CH", order: 14, testament: "OT", nameEn: "2 Chronicles", nameTa: "2 நாளாகமம்", chapters: 36, usfm: "14_2CHTAM.usfm" },
  { id: "EZR", order: 15, testament: "OT", nameEn: "Ezra", nameTa: "எஸ்றா", chapters: 10, usfm: "15_EZRTAM.usfm" },
  { id: "NEH", order: 16, testament: "OT", nameEn: "Nehemiah", nameTa: "நெகேமியா", chapters: 13, usfm: "16_NEHTAM.usfm" },
  { id: "EST", order: 17, testament: "OT", nameEn: "Esther", nameTa: "எஸ்தர்", chapters: 10, usfm: "17_ESTTAM.usfm" },
  { id: "JOB", order: 18, testament: "OT", nameEn: "Job", nameTa: "யோபு", chapters: 42, usfm: "18_JOBTAM.usfm" },
  { id: "PSA", order: 19, testament: "OT", nameEn: "Psalms", nameTa: "சங்கீதம்", chapters: 150, usfm: "19_PSATAM.usfm" },
  { id: "PRO", order: 20, testament: "OT", nameEn: "Proverbs", nameTa: "நீதிமொழிகள்", chapters: 31, usfm: "20_PROTAM.usfm" },
  { id: "ECC", order: 21, testament: "OT", nameEn: "Ecclesiastes", nameTa: "பிரசங்கி", chapters: 12, usfm: "21_ECCTAM.usfm" },
  { id: "SNG", order: 22, testament: "OT", nameEn: "Song of Solomon", nameTa: "உன்னதப்பாட்டு", chapters: 8, usfm: "22_SNGTAM.usfm" },
  { id: "ISA", order: 23, testament: "OT", nameEn: "Isaiah", nameTa: "ஏசாயா", chapters: 66, usfm: "23_ISATAM.usfm" },
  { id: "JER", order: 24, testament: "OT", nameEn: "Jeremiah", nameTa: "எரேமியா", chapters: 52, usfm: "24_JERTAM.usfm" },
  { id: "LAM", order: 25, testament: "OT", nameEn: "Lamentations", nameTa: "புலம்பல்", chapters: 5, usfm: "25_LAMTAM.usfm" },
  { id: "EZK", order: 26, testament: "OT", nameEn: "Ezekiel", nameTa: "எசேக்கியேல்", chapters: 48, usfm: "26_EZKTAM.usfm" },
  { id: "DAN", order: 27, testament: "OT", nameEn: "Daniel", nameTa: "தானியேல்", chapters: 12, usfm: "27_DANTAM.usfm" },
  { id: "HOS", order: 28, testament: "OT", nameEn: "Hosea", nameTa: "ஓசியா", chapters: 14, usfm: "28_HOSTAM.usfm" },
  { id: "JOL", order: 29, testament: "OT", nameEn: "Joel", nameTa: "யோவேல்", chapters: 3, usfm: "29_JOLTAM.usfm" },
  { id: "AMO", order: 30, testament: "OT", nameEn: "Amos", nameTa: "ஆமோஸ்", chapters: 9, usfm: "30_AMOTAM.usfm" },
  { id: "OBA", order: 31, testament: "OT", nameEn: "Obadiah", nameTa: "ஒபதியா", chapters: 1, usfm: "31_OBATAM.usfm" },
  { id: "JON", order: 32, testament: "OT", nameEn: "Jonah", nameTa: "யோனா", chapters: 4, usfm: "32_JONTAM.usfm" },
  { id: "MIC", order: 33, testament: "OT", nameEn: "Micah", nameTa: "மீகா", chapters: 7, usfm: "33_MICTAM.usfm" },
  { id: "NAM", order: 34, testament: "OT", nameEn: "Nahum", nameTa: "நாகூம்", chapters: 3, usfm: "34_NAMTAM.usfm" },
  { id: "HAB", order: 35, testament: "OT", nameEn: "Habakkuk", nameTa: "அபகூக்கு", chapters: 3, usfm: "35_HABTAM.usfm" },
  { id: "ZEP", order: 36, testament: "OT", nameEn: "Zephaniah", nameTa: "செப்பனியா", chapters: 3, usfm: "36_ZEPTAM.usfm" },
  { id: "HAG", order: 37, testament: "OT", nameEn: "Haggai", nameTa: "ஆகாய்", chapters: 2, usfm: "37_HAGTAM.usfm" },
  { id: "ZEC", order: 38, testament: "OT", nameEn: "Zechariah", nameTa: "சகரியா", chapters: 14, usfm: "38_ZECTAM.usfm" },
  { id: "MAL", order: 39, testament: "OT", nameEn: "Malachi", nameTa: "மல்கியா", chapters: 4, usfm: "39_MALTAM.usfm" },

  // New Testament (27 books)
  { id: "MAT", order: 40, testament: "NT", nameEn: "Matthew", nameTa: "மத்தேயு", chapters: 28, usfm: "41_MATTAM.usfm" },
  { id: "MRK", order: 41, testament: "NT", nameEn: "Mark", nameTa: "மாற்கு", chapters: 16, usfm: "42_MRKTAM.usfm" },
  { id: "LUK", order: 42, testament: "NT", nameEn: "Luke", nameTa: "லூக்கா", chapters: 24, usfm: "43_LUKTAM.usfm" },
  { id: "JHN", order: 43, testament: "NT", nameEn: "John", nameTa: "யோவான்", chapters: 21, usfm: "44_JHNTAM.usfm" },
  { id: "ACT", order: 44, testament: "NT", nameEn: "Acts", nameTa: "அப்போஸ்தலர் நடபடிகள்", chapters: 28, usfm: "45_ACTTAM.usfm" },
  { id: "ROM", order: 45, testament: "NT", nameEn: "Romans", nameTa: "ரோமர்", chapters: 16, usfm: "46_ROMTAM.usfm" },
  { id: "1CO", order: 46, testament: "NT", nameEn: "1 Corinthians", nameTa: "1 கொரிந்தியர்", chapters: 16, usfm: "47_1COTAM.usfm" },
  { id: "2CO", order: 47, testament: "NT", nameEn: "2 Corinthians", nameTa: "2 கொரிந்தியர்", chapters: 13, usfm: "48_2COTAM.usfm" },
  { id: "GAL", order: 48, testament: "NT", nameEn: "Galatians", nameTa: "கலாத்தியர்", chapters: 6, usfm: "49_GALTAM.usfm" },
  { id: "EPH", order: 49, testament: "NT", nameEn: "Ephesians", nameTa: "எபேசியர்", chapters: 6, usfm: "50_EPHTAM.usfm" },
  { id: "PHP", order: 50, testament: "NT", nameEn: "Philippians", nameTa: "பிலிப்பியர்", chapters: 4, usfm: "51_PHPTAM.usfm" },
  { id: "COL", order: 51, testament: "NT", nameEn: "Colossians", nameTa: "கொலோசெயர்", chapters: 4, usfm: "52_COLTAM.usfm" },
  { id: "1TH", order: 52, testament: "NT", nameEn: "1 Thessalonians", nameTa: "1 தெசலோனிக்கேயர்", chapters: 5, usfm: "53_1THTAM.usfm" },
  { id: "2TH", order: 53, testament: "NT", nameEn: "2 Thessalonians", nameTa: "2 தெசலோனிக்கேயர்", chapters: 3, usfm: "54_2THTAM.usfm" },
  { id: "1TI", order: 54, testament: "NT", nameEn: "1 Timothy", nameTa: "1 தீமோத்தேயு", chapters: 6, usfm: "55_1TITAM.usfm" },
  { id: "2TI", order: 55, testament: "NT", nameEn: "2 Timothy", nameTa: "2 தீமோத்தேயு", chapters: 4, usfm: "56_2TITAM.usfm" },
  { id: "TIT", order: 56, testament: "NT", nameEn: "Titus", nameTa: "தீத்து", chapters: 3, usfm: "57_TITTAM.usfm" },
  { id: "PHM", order: 57, testament: "NT", nameEn: "Philemon", nameTa: "பிலேமோன்", chapters: 1, usfm: "58_PHMTAM.usfm" },
  { id: "HEB", order: 58, testament: "NT", nameEn: "Hebrews", nameTa: "எபிரெயர்", chapters: 13, usfm: "59_HEBTAM.usfm" },
  { id: "JAS", order: 59, testament: "NT", nameEn: "James", nameTa: "யாக்கோபு", chapters: 5, usfm: "60_JASTAM.usfm" },
  { id: "1PE", order: 60, testament: "NT", nameEn: "1 Peter", nameTa: "1 பேதுரு", chapters: 5, usfm: "61_1PETAM.usfm" },
  { id: "2PE", order: 61, testament: "NT", nameEn: "2 Peter", nameTa: "2 பேதுரு", chapters: 3, usfm: "62_2PETAM.usfm" },
  { id: "1JN", order: 62, testament: "NT", nameEn: "1 John", nameTa: "1 யோவான்", chapters: 5, usfm: "63_1JNTAM.usfm" },
  { id: "2JN", order: 63, testament: "NT", nameEn: "2 John", nameTa: "2 யோவான்", chapters: 1, usfm: "64_2JNTAM.usfm" },
  { id: "3JN", order: 64, testament: "NT", nameEn: "3 John", nameTa: "3 யோவான்", chapters: 1, usfm: "65_3JNTAM.usfm" },
  { id: "JUD", order: 65, testament: "NT", nameEn: "Jude", nameTa: "யூதா", chapters: 1, usfm: "66_JUDTAM.usfm" },
  { id: "REV", order: 66, testament: "NT", nameEn: "Revelation", nameTa: "வெளிப்படுத்தின விசேஷம்", chapters: 22, usfm: "67_REVTAM.usfm" },
];

