// Davar lesson data. Add a lesson by adding an object here and its audio files in /audio.
// item fields: id, h (pointed Hebrew), t (transliteration), en (meaning, hidden by default),
// pic (placeholder picture), size ("big"|"small", optional), audio (file name without .mp3),
// quiz (false for helper words taught only through sentences), kind ("sentence" optional)
window.DAVAR_LESSONS = [
  {
    id: 1, title: "People", heb: "אֲנָשִׁים",
    items: [
      { id: "ish", img: "img/ish.webp",    h: "אִישׁ",   t: "ish",    en: "man",    pic: "🧔", audio: "ish" },
      { id: "ishah", img: "img/ishah.webp",  h: "אִשָּׁה",  t: "ishah",  en: "woman",  pic: "👩", audio: "ishah" },
      { id: "yeled", img: "img/yeled.webp",  h: "יֶלֶד",   t: "yeled",  en: "boy",    pic: "👦", audio: "yeled" },
      { id: "yaldah", img: "img/yaldah.webp", h: "יַלְדָּה", t: "yaldah", en: "girl",   pic: "👧", audio: "yaldah" },
      { id: "av", img: "img/av.webp",     h: "אָב",     t: "av",     en: "father", pic: "👨‍👧", audio: "av" },
      { id: "em", img: "img/em.webp",     h: "אֵם",     t: "em",     en: "mother", pic: "👩‍👦", audio: "em" }
    ]
  },
  {
    id: 2, title: "Sky and land", heb: "שָׁמַיִם וָאָרֶץ",
    items: [
      { id: "shemesh", img: "img/shemesh.webp", h: "שֶׁמֶשׁ", t: "shemesh", en: "sun",          pic: "☀️", audio: "shemesh" },
      { id: "yareach", img: "img/yareach.webp", h: "יָרֵחַ",  t: "yareach", en: "moon",         pic: "🌙", audio: "yareach" },
      { id: "kochav", img: "img/kochav.webp",  h: "כּוֹכָב", t: "kokhav",  en: "star",         pic: "⭐", audio: "kochav" },
      { id: "mayim", img: "img/mayim.webp",   h: "מַיִם",   t: "mayim",   en: "water",        pic: "💧", audio: "mayim" },
      { id: "ets", img: "img/ets.webp",     h: "עֵץ",     t: "ets",     en: "tree",         pic: "🌳", audio: "ets" },
      { id: "erets", img: "img/erets.webp",   h: "אֶרֶץ",   t: "erets",   en: "land, earth",  pic: "🌍", audio: "erets" }
    ]
  },
  {
    id: 3, title: "Animals", heb: "חַיּוֹת",
    items: [
      { id: "sus", img: "img/sus.webp",     h: "סוּס",    t: "sus",     en: "horse",   pic: "🐎", audio: "sus" },
      { id: "kelev", img: "img/kelev.webp",   h: "כֶּלֶב",  t: "kelev",   en: "dog",     pic: "🐕", audio: "kelev" },
      { id: "gamal", img: "img/gamal.webp",   h: "גָּמָל",  t: "gamal",   en: "camel",   pic: "🐪", audio: "gamal" },
      { id: "nachash", img: "img/nachash.webp", h: "נָחָשׁ",  t: "nachash", en: "serpent", pic: "🐍", audio: "nachash" },
      { id: "tsippor", img: "img/tsippor.webp", h: "צִפּוֹר", t: "tsipor", en: "bird",    pic: "🐦", audio: "tsippor" },
      { id: "dag", img: "img/dag.webp",     h: "דָּג",    t: "dag",     en: "fish",    pic: "🐟", audio: "dag" }
    ]
  },
  {
    id: 4, title: "This is…", heb: "זֶה",
    tip: "Hebrew needs no word for “is” here. זֶה points to a masculine word, זֹאת to a feminine one.",
    items: [
      { id: "bayit", img: "img/bayit.webp",  h: "בַּיִת", t: "bayit",  en: "house",           pic: "🏠", audio: "bayit" },
      { id: "lechem", img: "img/lechem.webp", h: "לֶחֶם",  t: "lechem", en: "bread",           pic: "🍞", audio: "lechem" },
      { id: "zeh", img: "img/point.webp",    h: "זֶה",    t: "zeh",    en: "this (masculine)", pic: "👉", audio: "zeh", quiz: false },
      { id: "zot", img: "img/point.webp",    h: "זֹאת",   t: "zot",    en: "this (feminine)",  pic: "👉", audio: "zot", quiz: false },
      { id: "s-zeh-ish", img: "img/s-zeh-ish.webp",     kind: "sentence", h: "זֶה אִישׁ",    t: "zeh ish",     en: "This is a man.",   pic: "👉🧔", audio: "s-zeh-ish" },
      { id: "s-zot-ishah", img: "img/s-zot-ishah.webp",   kind: "sentence", h: "זֹאת אִשָּׁה",  t: "zot ishah",   en: "This is a woman.", pic: "👉👩", audio: "s-zot-ishah" },
      { id: "s-zeh-sus", img: "img/s-zeh-sus.webp",     kind: "sentence", h: "זֶה סוּס",     t: "zeh sus",     en: "This is a horse.", pic: "👉🐎", audio: "s-zeh-sus" },
      { id: "s-zeh-bayit", img: "img/s-zeh-bayit.webp",   kind: "sentence", h: "זֶה בַּיִת",   t: "zeh bayit",   en: "This is a house.", pic: "👉🏠", audio: "s-zeh-bayit" },
      { id: "s-zot-tsippor", img: "img/s-zot-tsippor.webp", kind: "sentence", h: "זֹאת צִפּוֹר", t: "zot tsipor", en: "This is a bird.",  pic: "👉🐦", audio: "s-zot-tsippor" }
    ]
  },
  {
    id: 5, title: "The good horse", heb: "הַסּוּס הַטּוֹב",
    tip: "הַ on the front of a word means “the.” “The horse is big” is just “the horse big.”",
    items: [
      { id: "tov", img: "img/tov.webp",   h: "טוֹב",  t: "tov",   en: "good",  pic: "👍", audio: "tov" },
      { id: "ra", img: "img/ra.webp",    h: "רַע",   t: "ra",    en: "bad",   pic: "👎", audio: "ra" },
      { id: "gadol", img: "img/gadol.webp", h: "גָּדוֹל", t: "gadol", en: "big",   pic: "⭐", size: "big",   audio: "gadol" },
      { id: "katon", img: "img/katon.webp", h: "קָטֹן",  t: "katon", en: "small", pic: "⭐", size: "small", audio: "katon" },
      { id: "s-hasus-gadol", img: "img/s-hasus-gadol.webp",   kind: "sentence", h: "הַסּוּס גָּדוֹל", t: "hasus gadol",   en: "The horse is big.",    pic: "🐎", size: "big",   audio: "s-hasus-gadol" },
      { id: "s-hakelev-katon", img: "img/s-hakelev-katon.webp", kind: "sentence", h: "הַכֶּלֶב קָטֹן", t: "hakelev katon", en: "The dog is small.",    pic: "🐕", size: "small", audio: "s-hakelev-katon" },
      { id: "s-halechem-tov", img: "img/s-halechem-tov.webp",  kind: "sentence", h: "הַלֶּחֶם טוֹב",  t: "halechem tov",  en: "The bread is good.",   pic: "🍞👍", audio: "s-halechem-tov" },
      { id: "s-hanachash-ra", img: "img/s-hanachash-ra.webp",  kind: "sentence", h: "הַנָּחָשׁ רַע",   t: "hanachash ra",  en: "The serpent is bad.",  pic: "🐍👎", audio: "s-hanachash-ra" }
    ]
  },
  {
    id: 6, unit: 2, title: "Many", heb: "רַבִּים",
    tip: "Adding ־ִים to a word usually means “many.” Some words change shape: אִישׁ becomes אֲנָשִׁים. Many feminine words end in ־וֹת.",
    items: [
      { id: "susim", img: "img/susim.webp",    h: "סוּסִים",   t: "susim",    en: "horses",   pic: "🐎🐎🐎", audio: "susim" },
      { id: "kelavim", img: "img/kelavim.webp",  h: "כְּלָבִים",  t: "kelavim",  en: "dogs",     pic: "🐕🐕🐕", audio: "kelavim" },
      { id: "etsim", img: "img/etsim.webp",    h: "עֵצִים",    t: "etsim",    en: "trees",    pic: "🌳🌳🌳", audio: "etsim" },
      { id: "kochavim", img: "img/kochavim.webp", h: "כּוֹכָבִים", t: "kokhavim", en: "stars",    pic: "⭐⭐⭐", audio: "kochavim" },
      { id: "yeladim", img: "img/yeladim.webp",  h: "יְלָדִים",   t: "yeladim",  en: "boys, children", pic: "👦👦👦", audio: "yeladim" },
      { id: "yeladot", img: "img/yeladot.webp",  h: "יְלָדוֹת",   t: "yeladot",  en: "girls",    pic: "👧👧👧", audio: "yeladot" },
      { id: "anashim", img: "img/anashim.webp",  h: "אֲנָשִׁים",  t: "anashim",  en: "men",      pic: "🧔🧔🧔", audio: "anashim" },
      { id: "nashim", img: "img/nashim.webp",   h: "נָשִׁים",    t: "nashim",   en: "women",    pic: "👩👩👩", audio: "nashim" }
    ]
  },
  {
    id: 7, unit: 2, title: "I and you", heb: "אֲנִי וְאַתָּה",
    tip: "Again, no word for “am” or “are”: אֲנִי אִישׁ is “I am a man.” Hebrew has two words for “you”: אַתָּה for a man, אַתְּ for a woman.",
    items: [
      { id: "ani", img: "img/s-ani-ish.webp",  h: "אֲנִי", t: "ani",  en: "I",            pic: "🙋", audio: "ani", quiz: false },
      { id: "atah", img: "img/s-zeh-ish.webp", h: "אַתָּה", t: "atah", en: "you (a man)",  pic: "👉🧔", audio: "atah", quiz: false },
      { id: "at", img: "img/s-zot-ishah.webp",   h: "אַתְּ",  t: "at",   en: "you (a woman)", pic: "👉👩", audio: "at", quiz: false },
      { id: "hu", img: "img/ish.webp",   h: "הוּא",  t: "hu",   en: "he, it",       pic: "🧔", audio: "hu", quiz: false },
      { id: "hi", img: "img/ishah.webp",   h: "הִיא",  t: "hi",   en: "she, it",      pic: "👩", audio: "hi", quiz: false },
      { id: "s-ani-ish", img: "img/s-ani-ish.webp",    kind: "sentence", h: "אֲנִי אִישׁ",   t: "ani ish",    en: "I am a man.",      pic: "🙋‍♂️", audio: "s-ani-ish" },
      { id: "s-ani-ishah", img: "img/s-ani-ishah.webp",  kind: "sentence", h: "אֲנִי אִשָּׁה",  t: "ani ishah",  en: "I am a woman.",    pic: "🙋‍♀️", audio: "s-ani-ishah" },
      { id: "s-atah-yeled", img: "img/s-atah-yeled.webp", kind: "sentence", h: "אַתָּה יֶלֶד",  t: "atah yeled", en: "You are a boy.",   pic: "👉👦", audio: "s-atah-yeled" },
      { id: "s-at-yaldah", img: "img/s-at-yaldah.webp",  kind: "sentence", h: "אַתְּ יַלְדָּה", t: "at yaldah",  en: "You are a girl.",  pic: "👉👧", audio: "s-at-yaldah" },
      { id: "s-hu-av", img: "img/av.webp",      kind: "sentence", h: "הוּא אָב",     t: "hu av",      en: "He is a father.",  pic: "👨‍👧", audio: "s-hu-av" },
      { id: "s-hi-em", img: "img/em.webp",      kind: "sentence", h: "הִיא אֵם",     t: "hi em",      en: "She is a mother.", pic: "👩‍👦", audio: "s-hi-em" }
    ]
  },
  {
    id: 8, unit: 2, title: "In the house", heb: "בַּבַּיִת",
    tip: "Some little words join onto the front of the next word: בְּ “in” and לְ “to, for.” With “the,” בְּ + הַ becomes בַּ, so בַּבַּיִת is “in the house.”",
    items: [
      { id: "al", img: "img/al.webp",    h: "עַל",  t: "al",    en: "on, upon", pic: "⬆️", audio: "al", quiz: false },
      { id: "tachat", img: "img/tachat.webp", h: "תַּחַת", t: "tachat", en: "under",  pic: "⬇️", audio: "tachat", quiz: false },
      { id: "s-hadag-bamayim", img: "img/s-hadag-bamayim.webp",  kind: "sentence", h: "הַדָּג בַּמַּיִם",      t: "hadag bamayim",      en: "The fish is in the water.",   pic: "🐟💧", audio: "s-hadag-bamayim" },
      { id: "s-haish-babayit", img: "img/s-haish-babayit.webp",  kind: "sentence", h: "הָאִישׁ בַּבַּיִת",     t: "ha'ish babayit",      en: "The man is in the house.",    pic: "🧔🏠", audio: "s-haish-babayit" },
      { id: "s-tsippor-al-ets", img: "img/s-tsippor-al-ets.webp", kind: "sentence", h: "הַצִּפּוֹר עַל הָעֵץ",   t: "hatsipor al ha'ets", en: "The bird is on the tree.",    pic: "🐦🌳", audio: "s-tsippor-al-ets" },
      { id: "s-kelev-tachat-ets", img: "img/s-kelev-tachat-ets.webp", kind: "sentence", h: "הַכֶּלֶב תַּחַת הָעֵץ", t: "hakelev tachat ha'ets", en: "The dog is under the tree.", pic: "🐕🌳", audio: "s-kelev-tachat-ets" },
      { id: "s-lechem-laish", img: "img/s-lechem-laish.webp",   kind: "sentence", h: "הַלֶּחֶם לָאִישׁ",      t: "halechem la'ish",     en: "The bread is for the man.",   pic: "🍞🧔", audio: "s-lechem-laish" }
    ]
  },
  {
    id: 9, unit: 2, title: "And, also, not", heb: "וְ · גַּם · לֹא",
    tip: "“And” is just וְ joined to the front of the next word: אִישׁ וְאִשָּׁה, “a man and a woman.” לֹא before a word means “not.”",
    items: [
      { id: "gam", img: "img/s-gam-hi-yaldah.webp", h: "גַּם", t: "gam", en: "also, too", pic: "➕", audio: "gam", quiz: false },
      { id: "lo", img: "img/lo.webp",  h: "לֹא",  t: "lo",  en: "not, no",   pic: "🚫", audio: "lo", quiz: false },
      { id: "s-ish-veishah", img: "img/s-ish-veishah.webp",   kind: "sentence", h: "אִישׁ וְאִשָּׁה",      t: "ish ve'ishah",      en: "A man and a woman.",       pic: "🧔👩", audio: "s-ish-veishah" },
      { id: "s-sus-vegamal", img: "img/s-sus-vegamal.webp",   kind: "sentence", h: "סוּס וְגָמָל",       t: "sus vegamal",      en: "A horse and a camel.",     pic: "🐎🐪", audio: "s-sus-vegamal" },
      { id: "s-zeh-lo-kelev", img: "img/s-zeh-lo-kelev.webp",  kind: "sentence", h: "זֶה לֹא כֶּלֶב",      t: "zeh lo kelev",     en: "This is not a dog.",       pic: "👉🐈", audio: "s-zeh-lo-kelev" },
      { id: "s-lechem-lo-tov", img: "img/s-lechem-lo-tov.webp", kind: "sentence", h: "הַלֶּחֶם לֹא טוֹב",   t: "halechem lo tov",  en: "The bread is not good.",   pic: "🍞🚫", audio: "s-lechem-lo-tov" },
      { id: "s-gam-hi-yaldah", img: "img/s-gam-hi-yaldah.webp", kind: "sentence", h: "גַּם הִיא יַלְדָּה",   t: "gam hi yaldah",    en: "She is a girl too.",       pic: "👧👧", audio: "s-gam-hi-yaldah" }
    ]
  },
  {
    id: 10, unit: 2, title: "A short story", heb: "סִפּוּר",
    tip: "Every word in this story is one you already know. Read each line, listen, and see if you understand it before you tap Show meaning.",
    items: [
      { id: "st-1", img: "img/st-1.webp", kind: "sentence", h: "זֶה אִישׁ וְזֹאת אִשָּׁה",          t: "zeh ish vezot ishah",            en: "This is a man and this is a woman.",       pic: "👉🧔👩", audio: "st-1" },
      { id: "st-2", img: "img/st-2.webp", kind: "sentence", h: "הָאִישׁ אָב וְהָאִשָּׁה אֵם",        t: "ha'ish av veha'ishah em",          en: "The man is a father and the woman is a mother.", pic: "👨‍👩‍👧", audio: "st-2" },
      { id: "st-3", img: "img/st-3.webp", kind: "sentence", h: "הַיֶּלֶד וְהַיַּלְדָּה בַּבַּיִת",      t: "hayeled vehayaldah babayit",     en: "The boy and the girl are in the house.",   pic: "👦👧🏠", audio: "st-3" },
      { id: "st-4", img: "img/st-4.webp", kind: "sentence", h: "הַסּוּס תַּחַת הָעֵץ",              t: "hasus tachat ha'ets",             en: "The horse is under the tree.",             pic: "🐎🌳", audio: "st-4" },
      { id: "st-5", img: "img/st-5.webp", kind: "sentence", h: "הַסּוּס גָּדוֹל וְהַכֶּלֶב קָטֹן",     t: "hasus gadol vehakelev katon",    en: "The horse is big and the dog is small.",   pic: "🐎🐕", audio: "st-5" },
      { id: "st-6", img: "img/st-6.webp", kind: "sentence", h: "הַצִּפּוֹר עַל הַבַּיִת",             t: "hatsipor al habayit",           en: "The bird is on the house.",                pic: "🐦🏠", audio: "st-6" },
      { id: "st-7", img: "img/st-7.webp", kind: "sentence", h: "הַנָּחָשׁ לֹא בַּבַּיִת",             t: "hanachash lo babayit",           en: "The serpent is not in the house.",         pic: "🐍🚫🏠", audio: "st-7" }
    ]
  },
  {
    id: 11, unit: 3, title: "He walked", heb: "הָלַךְ",
    tip: "These words tell what someone did. Each one is the “he did it” form: הָלַךְ is “he walked.” Hebrew dictionaries list verbs in this same form.",
    items: [
      { id: "halakh", img: "img/halakh.webp", h: "הָלַךְ", t: "halakh", en: "he walked, went", pic: "🚶", audio: "halakh" },
      { id: "yashav", img: "img/yashav.webp", h: "יָשַׁב", t: "yashav", en: "he sat", pic: "🪑", audio: "yashav" },
      { id: "akhal", img: "img/akhal.webp",  h: "אָכַל", t: "akhal",  en: "he ate", pic: "🍞", audio: "akhal" },
      { id: "raah", img: "img/raah.webp",   h: "רָאָה", t: "ra'ah",  en: "he saw", pic: "👀", audio: "raah" },
      { id: "s3-ish-halakh", img: "img/s3-ish-halakh.webp",   kind: "sentence", h: "הָאִישׁ הָלַךְ",            t: "ha'ish halakh",              en: "The man walked.",             pic: "🧔🚶", audio: "s3-ish-halakh" },
      { id: "s3-yeled-yashav", img: "img/s3-yeled-yashav.webp", kind: "sentence", h: "הַיֶּלֶד יָשַׁב תַּחַת הָעֵץ", t: "hayeled yashav tachat ha'ets", en: "The boy sat under the tree.", pic: "👦🌳", audio: "s3-yeled-yashav" },
      { id: "s3-kelev-akhal", img: "img/s3-kelev-akhal.webp",  kind: "sentence", h: "הַכֶּלֶב אָכַל לֶחֶם",        t: "hakelev akhal lechem",      en: "The dog ate bread.",          pic: "🐕🍞", audio: "s3-kelev-akhal" },
      { id: "s3-ish-raah", img: "img/s3-ish-raah.webp",     kind: "sentence", h: "הָאִישׁ רָאָה נָחָשׁ",        t: "ha'ish ra'ah nachash",       en: "The man saw a serpent.",      pic: "🧔👀🐍", audio: "s3-ish-raah" }
    ]
  },
  {
    id: 12, unit: 3, title: "He said", heb: "אָמַר",
    tip: "In these lessons a colon starts what someone said: הָאִישׁ אָמַר: טוֹב, “The man said, ‘Good.’” קָרָא can mean “call” or “read.”",
    items: [
      { id: "amar", img: "img/amar.webp",  h: "אָמַר", t: "amar",  en: "he said", pic: "🗣️", audio: "amar" },
      { id: "qara", img: "img/qara.webp",  h: "קָרָא", t: "kara",  en: "he called, read", pic: "📣", audio: "qara" },
      { id: "shama", img: "img/shama.webp", h: "שָׁמַע", t: "shama", en: "he heard", pic: "👂", audio: "shama" },
      { id: "s3-ish-amar-tov", img: "img/s3-ish-amar-tov.webp", kind: "sentence", h: "הָאִישׁ אָמַר: טוֹב",   t: "ha'ish amar: tov",     en: "The man said, “Good.”",          pic: "🧔🗣️👍", audio: "s3-ish-amar-tov" },
      { id: "s3-yeled-shama", img: "img/s3-yeled-shama.webp",  kind: "sentence", h: "הַיֶּלֶד שָׁמַע צִפּוֹר", t: "hayeled shama tsipor", en: "The boy heard a bird.",        pic: "👦👂🐦", audio: "s3-yeled-shama" },
      { id: "s3-av-qara", img: "img/s3-av-qara.webp",      kind: "sentence", h: "הָאָב קָרָא לַיֶּלֶד",    t: "ha'av kara layeled",   en: "The father called to the boy.", pic: "👨📣👦", audio: "s3-av-qara" },
      { id: "s3-hu-amar-lo", img: "img/s3-hu-amar-lo.webp",   kind: "sentence", h: "הוּא אָמַר: לֹא",       t: "hu amar: lo",         en: "He said, “No.”",                pic: "🧔🚫", audio: "s3-hu-amar-lo" }
    ]
  },
  {
    id: 13, unit: 3, title: "God and the light", heb: "אֱלֹהִים",
    tip: "אֱלֹהִים ends in ־ִים like a plural, but when it means the God of Israel it takes a “he” verb: אֱלֹהִים אָמַר, “God said.” Davar doesn't picture God. The light from above is a reminder, not a portrait.",
    items: [
      { id: "elohim", img: "img/elohim.webp",   h: "אֱלֹהִים", t: "elohim",   en: "God", pic: "☁️", audio: "w-elohim", quiz: false },
      { id: "shamayim", img: "img/shamayim.webp", h: "שָׁמַיִם", t: "shamayim", en: "heavens, sky", pic: "☁️🌤️", audio: "shamayim" },
      { id: "or", img: "img/or.webp",       h: "אוֹר",    t: "or",       en: "light", pic: "🪔", audio: "or" },
      { id: "choshekh", img: "img/choshekh.webp", h: "חֹשֶׁךְ",  t: "choshekh", en: "darkness", pic: "🌑", audio: "choshekh" },
      { id: "s3-or-tov", img: "img/s3-or-tov.webp",             kind: "sentence", h: "הָאוֹר טוֹב",        t: "ha'or tov",            en: "The light is good.",           pic: "🪔👍", audio: "s3-or-tov" },
      { id: "s3-shemesh-bashamayim", img: "img/s3-shemesh-bashamayim.webp", kind: "sentence", h: "הַשֶּׁמֶשׁ בַּשָּׁמַיִם", t: "hashemesh bashamayim", en: "The sun is in the sky.",       pic: "☀️☁️", audio: "s3-shemesh-bashamayim" },
      { id: "s3-yareach-bachoshekh", img: "img/s3-yareach-bachoshekh.webp", kind: "sentence", h: "הַיָּרֵחַ בַּחֹשֶׁךְ",   t: "hayareach bachoshekh", en: "The moon is in the darkness.", pic: "🌙🌑", audio: "s3-yareach-bachoshekh" },
      { id: "s3-elohim-amar", img: "img/elohim.webp",        kind: "sentence", h: "אֱלֹהִים אָמַר",      t: "elohim amar",         en: "God said.",                    pic: "☁️🗣️", audio: "s3-elohim-amar" }
    ]
  },
  {
    id: 14, unit: 3, title: "Created and made", heb: "בָּרָא",
    tip: "אֵת has no English word. It stands in front of a definite object, the thing the action happens to: רָאָה אֶת הַסּוּס, “he saw the horse.” You'll meet it twice in Genesis 1:1.",
    items: [
      { id: "bara", img: "img/bara.webp",   h: "בָּרָא",   t: "bara",   en: "he created", pic: "🌍✨", audio: "w-bara", quiz: false },
      { id: "asah", img: "img/asah.webp",   h: "עָשָׂה",   t: "asah",   en: "he made, did", pic: "🏺", audio: "asah" },
      { id: "hayah", img: "img/s3-yeled-hayah-babayit.webp",  h: "הָיָה",    t: "hayah",  en: "he was, it was", pic: "⏳", audio: "hayah", quiz: false },
      { id: "reshit", img: "img/reshit.webp", h: "רֵאשִׁית", t: "reshit", en: "beginning", pic: "🌅", audio: "reshit", quiz: false },
      { id: "et", img: "img/s3-yeled-raah-et-sus.webp",     h: "אֵת",     t: "et",     en: "(marks the object)", pic: "🎯", audio: "w-et", quiz: false },
      { id: "s3-ish-asah-lechem", img: "img/s3-ish-asah-lechem.webp",     kind: "sentence", h: "הָאִישׁ עָשָׂה לֶחֶם",       t: "ha'ish asah lechem",        en: "The man made bread.",         pic: "🧔🍞", audio: "s3-ish-asah-lechem" },
      { id: "s3-yeled-raah-et-sus", img: "img/s3-yeled-raah-et-sus.webp",   kind: "sentence", h: "הַיֶּלֶד רָאָה אֶת הַסּוּס",   t: "hayeled ra'ah et hasus",   en: "The boy saw the horse.",      pic: "👦👀🐎", audio: "s3-yeled-raah-et-sus" },
      { id: "s3-yeled-hayah-babayit", img: "img/s3-yeled-hayah-babayit.webp", kind: "sentence", h: "הַיֶּלֶד הָיָה בַּבַּיִת",    t: "hayeled hayah babayit",    en: "The boy was in the house.",   pic: "👦🏠", audio: "s3-yeled-hayah-babayit" },
      { id: "s3-elohim-bara", img: "img/bara.webp",         kind: "sentence", h: "אֱלֹהִים בָּרָא אֶת הָאָרֶץ", t: "elohim bara et ha'arets",   en: "God created the earth.",      pic: "🌍✨☁️", audio: "s3-elohim-bara" }
    ]
  },
  {
    id: 15, unit: 3, title: "The dog and the bread", heb: "הַכֶּלֶב וְהַלֶּחֶם",
    tip: "A short story using only words you know. Read each line and see if you understand it before you tap Show meaning.",
    items: [
      { id: "st3-1", img: "img/st3-1.webp", kind: "sentence", h: "הָאִישׁ יָשַׁב בַּבַּיִת",            t: "ha'ish yashav babayit",            en: "The man sat in the house.",        pic: "🧔🏠", audio: "st3-1" },
      { id: "st3-2", img: "img/st3-2.webp", kind: "sentence", h: "הוּא שָׁמַע כֶּלֶב",                t: "hu shama kelev",                  en: "He heard a dog.",                  pic: "👂🐕", audio: "st3-2" },
      { id: "st3-3", img: "img/st3-3.webp", kind: "sentence", h: "הוּא רָאָה אֶת הַכֶּלֶב תַּחַת הָעֵץ", t: "hu ra'ah et hakelev tachat ha'ets", en: "He saw the dog under the tree.",   pic: "👀🐕🌳", audio: "st3-3" },
      { id: "st3-4", img: "img/st3-4.webp", kind: "sentence", h: "הַכֶּלֶב אָכַל אֶת הַלֶּחֶם",         t: "hakelev akhal et halechem",       en: "The dog ate the bread.",           pic: "🐕🍞😋", audio: "st3-4" },
      { id: "st3-5", img: "img/st3-5.webp", kind: "sentence", h: "הָאִישׁ אָמַר: לֹא טוֹב",           t: "ha'ish amar: lo tov",              en: "The man said, “Not good!”",        pic: "🧔👎", audio: "st3-5" },
      { id: "st3-6", img: "img/st3-6.webp", kind: "sentence", h: "הַיֶּלֶד עָשָׂה לֶחֶם",              t: "hayeled asah lechem",             en: "The boy made bread.",              pic: "👦🍞", audio: "st3-6" },
      { id: "st3-7", img: "img/st3-7.webp", kind: "sentence", h: "וְהַלֶּחֶם הָיָה טוֹב",              t: "vehalechem hayah tov",            en: "And the bread was good.",          pic: "🍞👍", audio: "st3-7" }
    ]
  },
  {
    id: 16, unit: 4, title: "Day and night", heb: "יוֹם וָלַיְלָה",
    tip: "In the Bible, a day begins at evening. That's why Genesis says “there was evening and there was morning.” בַּ in front of a word means “in the”: בַּבֹּקֶר “in the morning.”",
    items: [
      { id: "yom", img: "img/yom.webp", h: "יוֹם", t: "yom", en: "day", pic: "☀️", audio: "yom" },
      { id: "laylah", img: "img/laylah.webp", h: "לַיְלָה", t: "laylah", en: "night", pic: "🌌", audio: "laylah" },
      { id: "erev", img: "img/erev.webp", h: "עֶרֶב", t: "erev", en: "evening", pic: "🌇", audio: "erev" },
      { id: "boker", img: "img/boker.webp", h: "בֹּקֶר", t: "boker", en: "morning", pic: "🌄", audio: "boker" },
      { id: "echad", img: "img/echad.webp", h: "אֶחָד", t: "echad", en: "one", pic: "1️⃣", audio: "echad" },
      { id: "s4-yom-echad", img: "img/yom.webp", kind: "sentence", h: "יוֹם אֶחָד", t: "yom echad", en: "One day.", pic: "☀️1️⃣", audio: "s4-yom-echad" },
      { id: "s4-yareach-balaylah", img: "img/s4-yareach-balaylah.webp", kind: "sentence", h: "הַיָּרֵחַ בַּלַּיְלָה", t: "hayareach balaylah", en: "The moon is in the night.", pic: "🌙🌌", audio: "s4-yareach-balaylah" },
      { id: "s4-boker-yeled-akhal", img: "img/s4-boker-yeled-akhal.webp", kind: "sentence", h: "בַּבֹּקֶר הַיֶּלֶד אָכַל לֶחֶם", t: "baboker hayeled akhal lechem", en: "In the morning the boy ate bread.", pic: "🌄👦🍞", audio: "s4-boker-yeled-akhal" },
      { id: "s4-erev-ish-yashav", img: "img/s4-erev-ish-yashav.webp", kind: "sentence", h: "בָּעֶרֶב הָאִישׁ יָשַׁב בַּבַּיִת", t: "ba'erev ha'ish yashav babayit", en: "In the evening the man sat in the house.", pic: "🌇🧔🏠", audio: "s4-erev-ish-yashav" }
    ]
  },
  {
    id: 17, unit: 4, title: "And God said", heb: "וַיֹּאמֶר אֱלֹהִים",
    tip: "Bible stories move forward with a special “and he…” verb form. Put וַ in front and the verb tells what happened next: אָמַר “he said” becomes וַיֹּאמֶר “and he said.” This form is everywhere in Genesis.",
    items: [
      { id: "vayomer", img: "img/amar.webp", h: "וַיֹּאמֶר", t: "vayomer", en: "and he said", pic: "🗣️", audio: "vayomer" },
      { id: "yehi", img: "img/s4-yehi-or.webp", h: "יְהִי", t: "yehi", en: "let there be", pic: "✨", audio: "yehi" },
      { id: "vayehi", img: "img/or.webp", h: "וַיְהִי", t: "vayhi", en: "and there was", pic: "🌟", audio: "vayehi" },
      { id: "vayar", img: "img/raah.webp", h: "וַיַּרְא", t: "vayar", en: "and he saw", pic: "👀", audio: "vayar" },
      { id: "ki", img: "img/tov.webp", h: "כִּי", t: "ki", en: "that, because", pic: "➡️", audio: "ki", quiz: false },
      { id: "s4-vayomer-ish-tov", img: "img/s3-ish-amar-tov.webp", kind: "sentence", h: "וַיֹּאמֶר הָאִישׁ: טוֹב", t: "vayomer ha'ish: tov", en: "And the man said, “Good.”", pic: "🧔👍", audio: "s4-vayomer-ish-tov" },
      { id: "s4-vayar-yeled-kelev", img: "img/s4-vayar-yeled-kelev.webp", kind: "sentence", h: "וַיַּרְא הַיֶּלֶד אֶת הַכֶּלֶב", t: "vayar hayeled et hakelev", en: "And the boy saw the dog.", pic: "👦👀🐕", audio: "s4-vayar-yeled-kelev" },
      { id: "s4-yehi-or", img: "img/s4-yehi-or.webp", kind: "sentence", h: "יְהִי אוֹר", t: "yehi or", en: "Let there be light.", pic: "✨💡", audio: "s4-yehi-or" },
      { id: "s4-vayar-ki-tov", img: "img/s4-vayar-ki-tov.webp", kind: "sentence", h: "וַיַּרְא כִּי טוֹב", t: "vayar ki tov", en: "And he saw that it was good.", pic: "👀👍", audio: "s4-vayar-ki-tov" },
      { id: "s4-vayehi-erev", img: "img/erev.webp", kind: "sentence", h: "וַיְהִי עֶרֶב", t: "vayhi erev", en: "And there was evening.", pic: "🌇", audio: "s4-vayehi-erev" }
    ]
  },
  {
    id: 18, unit: 4, title: "Genesis 1:1–2", heb: "בְּרֵאשִׁית",
    tip: "When two nouns stand together, the first one means “… of”: פְּנֵי תְהוֹם is “the face of the deep.” Verse 2 uses הָיְתָה, the form of “was” for a feminine word like אֶרֶץ.",
    items: [
      { id: "tohu", img: "img/tohu.webp", h: "תֹהוּ וָבֹהוּ", t: "tohu vavohu", en: "without form and void", pic: "🌫️", audio: "tohu" },
      { id: "tehom", img: "img/tehom.webp", h: "תְּהוֹם", t: "tehom", en: "the deep (waters)", pic: "🌊", audio: "tehom" },
      { id: "ruach", img: "img/ruach.webp", h: "רוּחַ", t: "ruach", en: "spirit, wind", pic: "🌬️", audio: "ruach" },
      { id: "merachefet", img: "img/merachefet.webp", h: "מְרַחֶפֶת", t: "merachefet", en: "hovering", pic: "🕊️", audio: "merachefet" },
      { id: "penei", img: "img/tehom.webp", h: "פְּנֵי", t: "penei", en: "the face of, the surface of", pic: "🌊", audio: "penei", quiz: false },
      { id: "hayetah", img: "img/tohu.webp", h: "הָיְתָה", t: "hayetah", en: "she was, it was (feminine)", pic: "⏳", audio: "hayetah", quiz: false },
      { id: "s4-arets-tohu", img: "img/tohu.webp", kind: "sentence", h: "הָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ", t: "ha'arets hayetah tohu vavohu", en: "The earth was without form and void.", pic: "🌍🌫️", audio: "s4-arets-tohu", quiz: false },
      { id: "gen1-1", img: "img/gen1-1.webp", kind: "sentence", h: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ", t: "bereshit bara elohim et hashamayim ve'et ha'arets", en: "In the beginning, God created the heavens and the earth. (Genesis 1:1)", pic: "🌍✨", audio: "gen1-1" },
      { id: "gen1-2", img: "img/gen1-2.webp", kind: "sentence", h: "וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם", t: "veha'arets hayetah tohu vavohu, vechoshekh al-penei tehom, veruach elohim merachefet al-penei hamayim", en: "The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters. (Genesis 1:2)", pic: "🌊🌬️", audio: "gen1-2" }
    ]
  },
  {
    id: 19, unit: 4, title: "Genesis 1:3–5", heb: "וַיְהִי אוֹר",
    tip: "לְ (or לָ) means “to” or “for.” In verse 5, וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם is “God called the light Day,” word for word “God called to the light: Day.”",
    items: [
      { id: "vayavdel", img: "img/vayavdel.webp", h: "וַיַּבְדֵּל", t: "vayavdel", en: "and he separated", pic: "◐", audio: "vayavdel" },
      { id: "bein", img: "img/vayavdel.webp", h: "בֵּין", t: "bein", en: "between", pic: "↔️", audio: "bein", quiz: false },
      { id: "vayikra", img: "img/qara.webp", h: "וַיִּקְרָא", t: "vayikra", en: "and he called", pic: "📣", audio: "vayikra" },
      { id: "s4-bein-or-choshekh", img: "img/vayavdel.webp", kind: "sentence", h: "בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ", t: "bein ha'or uvein hachoshekh", en: "Between the light and the darkness.", pic: "◐", audio: "s4-bein-or-choshekh", quiz: false },
      { id: "gen1-3", img: "img/s4-yehi-or.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר", t: "vayomer elohim yehi or, vayhi or", en: "And God said, “Let there be light,” and there was light. (Genesis 1:3)", pic: "✨💡", audio: "gen1-3" },
      { id: "gen1-4", img: "img/vayavdel.webp", kind: "sentence", h: "וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ", t: "vayar elohim et-ha'or ki-tov, vayavdel elohim bein ha'or uvein hachoshekh", en: "And God saw that the light was good. And God separated the light from the darkness. (Genesis 1:4)", pic: "◐👍", audio: "gen1-4" },
      { id: "gen1-5", img: "img/gen1-5.webp", kind: "sentence", h: "וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד", t: "vayikra elohim la'or yom, velachoshekh kara laylah. vayhi erev, vayhi voker, yom echad", en: "God called the light Day, and the darkness he called Night. And there was evening and there was morning, the first day. (Genesis 1:5)", pic: "🌇🌄", audio: "gen1-5" }
    ]
  },
  {
    id: 20, unit: 4, title: "Read it yourself", heb: "בְּרֵאשִׁית א",
    tip: "You know every word in Genesis 1:1–5 now. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-1-5",
    items: []
  },
  {
    id: 21, unit: 5, title: "Above and below", heb: "מֵעַל וּמִתַּחַת",
    tip: "מִ or מֵ in front of a word means “from.” You know עַל “on” and תַּחַת “under,” so מֵעַל is “above” and מִתַּחַת is “below.”",
    items: [
      { id: "rakia", img: "img/rakia.webp", h: "רָקִיעַ", t: "rakia", en: "expanse, the sky-dome", pic: "🌌", audio: "rakia" },
      { id: "betokh", img: "img/betokh.webp", h: "בְּתוֹךְ", t: "betokh", en: "in the middle of", pic: "🎯", audio: "betokh" },
      { id: "meal", img: "img/meal.webp", h: "מֵעַל", t: "me'al", en: "above", pic: "⬆️", audio: "meal" },
      { id: "mitachat", img: "img/tachat.webp", h: "מִתַּחַת", t: "mitachat", en: "below, under", pic: "⬇️", audio: "mitachat" },
      { id: "makom", img: "img/makom.webp", h: "מָקוֹם", t: "makom", en: "place", pic: "📍", audio: "makom" },
      { id: "asher", img: "img/point.webp", h: "אֲשֶׁר", t: "asher", en: "which, who, that", pic: "👉", audio: "asher", quiz: false },
      { id: "s5-tsippor-meal-bayit", img: "img/meal.webp", kind: "sentence", h: "הַצִּפּוֹר מֵעַל הַבַּיִת", t: "hatsipor me'al habayit", en: "The bird is above the house.", pic: "🐦⬆️🏠", audio: "s5-tsippor-meal-bayit" },
      { id: "s5-dag-betokh-mayim", img: "img/s-hadag-bamayim.webp", kind: "sentence", h: "הַדָּג בְּתוֹךְ הַמַּיִם", t: "hadag betokh hamayim", en: "The fish is in the middle of the water.", pic: "🐟💧", audio: "s5-dag-betokh-mayim" },
      { id: "s5-ish-asher-raah", img: "img/s3-yeled-raah-et-sus.webp", kind: "sentence", h: "הָאִישׁ אֲשֶׁר רָאָה אֶת הַסּוּס", t: "ha'ish asher ra'ah et hasus", en: "The man who saw the horse.", pic: "🧔👀🐎", audio: "s5-ish-asher-raah" }
    ]
  },
  {
    id: 22, unit: 5, title: "And it was so", heb: "וַיְהִי־כֵן",
    tip: "עָשָׂה “he made” becomes וַיַּעַשׂ “and he made” in a story, just as אָמַר became וַיֹּאמֶר. After day one, days get counting words: יוֹם אֶחָד “day one,” then יוֹם שֵׁנִי “a second day.”",
    items: [
      { id: "vayaas", img: "img/asah.webp", h: "וַיַּעַשׂ", t: "vaya'as", en: "and he made", pic: "🛠️", audio: "vayaas" },
      { id: "ken", img: "img/tov.webp", h: "כֵּן", t: "ken", en: "so, thus", pic: "✔️", audio: "ken", quiz: false },
      { id: "sheni", img: "img/sheni.webp", h: "שֵׁנִי", t: "sheni", en: "second", pic: "2️⃣", audio: "sheni" },
      { id: "s5-vayehi-khen", img: "img/or.webp", kind: "sentence", h: "וַיְהִי־כֵן", t: "vayhi khen", en: "And it was so.", pic: "✔️", audio: "s5-vayehi-khen" },
      { id: "s5-vayaas-ish-lechem", img: "img/s3-ish-asah-lechem.webp", kind: "sentence", h: "וַיַּעַשׂ הָאִישׁ לֶחֶם", t: "vaya'as ha'ish lechem", en: "And the man made bread.", pic: "🧔🍞", audio: "s5-vayaas-ish-lechem" },
      { id: "s5-yom-sheni", img: "img/sheni.webp", kind: "sentence", h: "יוֹם שֵׁנִי", t: "yom sheni", en: "A second day.", pic: "☀️2️⃣", audio: "s5-yom-sheni" },
      { id: "s5-vayikra-av-layeled", img: "img/s3-av-qara.webp", kind: "sentence", h: "וַיִּקְרָא הָאָב לַיֶּלֶד", t: "vayikra ha'av layeled", en: "And the father called to the boy.", pic: "👨📣👦", audio: "s5-vayikra-av-layeled" }
    ]
  },
  {
    id: 23, unit: 5, title: "Genesis 1:6–8", heb: "יְהִי רָקִיעַ",
    tip: "לָ “to the” joins רָקִיעַ: לָרָקִיעַ. בֵּין מַיִם לָמָיִם is “between water and water.”",
    items: [
      { id: "vihi", img: "img/s4-yehi-or.webp", h: "וִיהִי", t: "vihi", en: "and let it be", pic: "✨", audio: "vihi", quiz: false },
      { id: "mavdil", img: "img/vayavdel.webp", h: "מַבְדִּיל", t: "mavdil", en: "separating", pic: "◐", audio: "mavdil" },
      { id: "gen1-6", img: "img/gen1-6.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם", t: "vayomer elohim yehi rakia betokh hamayim, vihi mavdil bein mayim lamayim", en: "And God said, “Let there be an expanse in the midst of the waters, and let it separate the waters from the waters.” (Genesis 1:6)", pic: "🌌💧", audio: "gen1-6" },
      { id: "gen1-7", img: "img/rakia.webp", kind: "sentence", h: "וַיַּעַשׂ אֱלֹהִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן", t: "vaya'as elohim et-harakia, vayavdel bein hamayim asher mitachat larakia uvein hamayim asher me'al larakia, vayhi khen", en: "And God made the expanse and separated the waters that were under the expanse from the waters that were above the expanse. And it was so. (Genesis 1:7)", pic: "🌌⬆️⬇️", audio: "gen1-7" },
      { id: "gen1-8", img: "img/shamayim.webp", kind: "sentence", h: "וַיִּקְרָא אֱלֹהִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי", t: "vayikra elohim larakia shamayim. vayhi erev, vayhi voker, yom sheni", en: "And God called the expanse Heaven. And there was evening and there was morning, the second day. (Genesis 1:8)", pic: "🌌🌇🌄", audio: "gen1-8" }
    ]
  },
  {
    id: 24, unit: 5, title: "Seas and dry land", heb: "יַבָּשָׁה וְיַמִּים",
    tip: "מִקְוֵה הַמַּיִם is “the gathering of the waters,” the same “of” shape as פְּנֵי תְהוֹם in Lesson 18. יָם is “sea” and יַמִּים is “seas.”",
    items: [
      { id: "yabashah", img: "img/yabashah.webp", h: "יַבָּשָׁה", t: "yabashah", en: "dry land", pic: "🏝️", audio: "yabashah" },
      { id: "yam", img: "img/yam.webp", h: "יָם", t: "yam", en: "sea", pic: "🌊", audio: "yam" },
      { id: "yamim", img: "img/yam.webp", h: "יַמִּים", t: "yamim", en: "seas", pic: "🌊🌊", audio: "yamim" },
      { id: "mikveh", img: "img/mikveh.webp", h: "מִקְוֵה", t: "mikveh", en: "gathering of", pic: "💧💧", audio: "mikveh" },
      { id: "yikavu", img: "img/mikveh.webp", h: "יִקָּווּ", t: "yikavu", en: "let (them) be gathered", pic: "💧➡️", audio: "yikavu", quiz: false },
      { id: "el", img: "img/halakh.webp", h: "אֶל", t: "el", en: "to, toward", pic: "➡️", audio: "el", quiz: false },
      { id: "gen1-9", img: "img/yabashah.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן", t: "vayomer elohim yikavu hamayim mitachat hashamayim el-makom echad, vetera'eh hayabashah, vayhi khen", en: "And God said, “Let the waters under the heavens be gathered together into one place, and let the dry land appear.” And it was so. (Genesis 1:9)", pic: "💧🏝️", audio: "gen1-9" },
      { id: "gen1-10", img: "img/yam.webp", kind: "sentence", h: "וַיִּקְרָא אֱלֹהִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹהִים כִּי־טוֹב", t: "vayikra elohim layabashah erets, ulemikveh hamayim kara yamim. vayar elohim ki-tov", en: "God called the dry land Earth, and the waters that were gathered together he called Seas. And God saw that it was good. (Genesis 1:10)", pic: "🌍🌊👍", audio: "gen1-10" }
    ]
  },
  {
    id: 25, unit: 5, title: "Read it yourself", heb: "יוֹם שֵׁנִי",
    tip: "Genesis 1:6–10 uses only words you know now. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-6-10",
    items: []
  },
  {
    id: 26, unit: 6, title: "Seed and fruit", heb: "זֶרַע וּפְרִי",
    tip: "Genesis names the plants God made: grass, seed-bearing plants, and fruit trees. עֵץ פְּרִי, “a tree of fruit,” is a fruit tree.",
    items: [
      { id: "deshe", img: "img/deshe.webp", h: "דֶּשֶׁא", t: "deshe", en: "grass, green plants", pic: "🌱", audio: "deshe" },
      { id: "esev", img: "img/esev.webp", h: "עֵשֶׂב", t: "esev", en: "plant", pic: "🌿", audio: "esev" },
      { id: "zera", img: "img/zera.webp", h: "זֶרַע", t: "zera", en: "seed", pic: "🌰", audio: "zera" },
      { id: "peri", img: "img/peri.webp", h: "פְּרִי", t: "peri", en: "fruit", pic: "🍎", audio: "peri" },
      { id: "ets-peri", img: "img/ets-peri.webp", h: "עֵץ פְּרִי", t: "ets peri", en: "fruit tree", pic: "🌳🍎", audio: "ets-peri" },
      { id: "s6-yeled-akhal-peri", img: "img/peri.webp", kind: "sentence", h: "הַיֶּלֶד אָכַל פְּרִי", t: "hayeled akhal peri", en: "The boy ate fruit.", pic: "👦🍎", audio: "s6-yeled-akhal-peri" },
      { id: "s6-zera-baarets", img: "img/zera.webp", kind: "sentence", h: "הַזֶּרַע בָּאָרֶץ", t: "hazera ba'arets", en: "The seed is in the ground.", pic: "🌰🌍", audio: "s6-zera-baarets" },
      { id: "s6-hadeshe-tov", img: "img/deshe.webp", kind: "sentence", h: "הַדֶּשֶׁא טוֹב", t: "hadeshe tov", en: "The grass is good.", pic: "🌱👍", audio: "s6-hadeshe-tov" }
    ]
  },
  {
    id: 27, unit: 6, title: "After its kind", heb: "לְמִינוֹ",
    tip: "Add ־וֹ to the end of a word and it means “his” or “its”: זֶרַע “seed,” זַרְעוֹ “its seed.” בְּ “in” + ־וֹ is בּוֹ “in it.” עֹשֶׂה is the “doing” form of עָשָׂה: “making.”",
    items: [
      { id: "min", img: "img/min.webp", h: "מִין", t: "min", en: "kind, type", pic: "🌷🌷🌷", audio: "min" },
      { id: "lemino", img: "img/min.webp", h: "לְמִינוֹ", t: "lemino", en: "after its kind", pic: "🌷🌷", audio: "lemino" },
      { id: "zaro", img: "img/zera.webp", h: "זַרְעוֹ", t: "zar'o", en: "its seed", pic: "🌰", audio: "zaro" },
      { id: "bo", img: "img/peri.webp", h: "בּוֹ", t: "bo", en: "in it", pic: "⬇️", audio: "bo", quiz: false },
      { id: "oseh", img: "img/asah.webp", h: "עֹשֶׂה", t: "oseh", en: "making, doing", pic: "🛠️", audio: "oseh" },
      { id: "s6-ets-oseh-peri", img: "img/ets-peri.webp", kind: "sentence", h: "עֵץ עֹשֶׂה פְּרִי", t: "ets oseh peri", en: "A tree making fruit.", pic: "🌳🍎", audio: "s6-ets-oseh-peri" },
      { id: "s6-zaro-bo", img: "img/zera.webp", kind: "sentence", h: "זַרְעוֹ בּוֹ", t: "zar'o bo", en: "Its seed is in it.", pic: "🍎🌰", audio: "s6-zaro-bo" },
      { id: "s6-ish-oseh-lechem", img: "img/s3-ish-asah-lechem.webp", kind: "sentence", h: "הָאִישׁ עֹשֶׂה לֶחֶם", t: "ha'ish oseh lechem", en: "The man is making bread.", pic: "🧔🍞", audio: "s6-ish-oseh-lechem" }
    ]
  },
  {
    id: 28, unit: 6, title: "Genesis 1:11–13", heb: "תַּדְשֵׁא הָאָרֶץ",
    tip: "אֶרֶץ is feminine, so its verbs start with תּ: תַּדְשֵׁא “let it sprout,” וַתּוֹצֵא “and it brought out.” מַזְרִיעַ זֶרַע is “seeding seed,” plants that make seed.",
    items: [
      { id: "tadshe", img: "img/deshe.webp", h: "תַּדְשֵׁא", t: "tadshe", en: "let (it) sprout", pic: "🌱", audio: "tadshe", quiz: false },
      { id: "mazria", img: "img/zera.webp", h: "מַזְרִיעַ", t: "mazria", en: "yielding seed", pic: "🌰", audio: "mazria" },
      { id: "vatotse", img: "img/gen1-11.webp", h: "וַתּוֹצֵא", t: "vatotse", en: "and it brought out", pic: "🌱⬆️", audio: "vatotse" },
      { id: "shelishi", img: "img/shelishi.webp", h: "שְׁלִישִׁי", t: "shelishi", en: "third", pic: "3️⃣", audio: "shelishi" },
      { id: "gen1-11", img: "img/gen1-11.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן", t: "vayomer elohim tadshe ha'arets deshe, esev mazria zera, ets peri oseh peri lemino asher zar'o-vo al-ha'arets. vayhi khen", en: "And God said, “Let the earth sprout vegetation, plants yielding seed, and fruit trees bearing fruit in which is their seed, each according to its kind, on the earth.” And it was so. (Genesis 1:11)", pic: "🌱🌳", audio: "gen1-11" },
      { id: "gen1-12", img: "img/ets-peri.webp", kind: "sentence", h: "וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹהִים כִּי־טוֹב", t: "vatotse ha'arets deshe, esev mazria zera lemineihu, ve'ets oseh-peri asher zar'o-vo lemineihu. vayar elohim ki-tov", en: "The earth brought forth vegetation, plants yielding seed according to their own kinds, and trees bearing fruit in which is their seed, each according to its kind. And God saw that it was good. (Genesis 1:12)", pic: "🌿🌳👍", audio: "gen1-12" },
      { id: "gen1-13", img: "img/shelishi.webp", kind: "sentence", h: "וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי", t: "vayhi erev, vayhi voker, yom shelishi", en: "And there was evening and there was morning, the third day. (Genesis 1:13)", pic: "🌇🌄3️⃣", audio: "gen1-13" }
    ]
  },
  {
    id: 29, unit: 6, title: "The fruit tree", heb: "עֵץ הַפְּרִי",
    tip: "A short story using only words you know. Read each line and see if you understand it before you tap Show meaning.",
    items: [
      { id: "st6-1", img: "img/st6-1.webp", kind: "sentence", h: "בַּבֹּקֶר הָאִישׁ הָלַךְ אֶל הָעֵץ", t: "baboker ha'ish halakh el ha'ets", en: "In the morning the man walked to the tree.", pic: "🌄🧔🌳", audio: "st6-1" },
      { id: "st6-2", img: "img/ets-peri.webp", kind: "sentence", h: "הָעֵץ עֹשֶׂה פְּרִי", t: "ha'ets oseh peri", en: "The tree makes fruit.", pic: "🌳🍎", audio: "st6-2" },
      { id: "st6-3", img: "img/peri.webp", kind: "sentence", h: "הַפְּרִי גָּדוֹל וְטוֹב", t: "haperi gadol vetov", en: "The fruit is big and good.", pic: "🍎👍", audio: "st6-3" },
      { id: "st6-4", img: "img/st6-4.webp", kind: "sentence", h: "הָאִישׁ אָכַל אֶת הַפְּרִי", t: "ha'ish akhal et haperi", en: "The man ate the fruit.", pic: "🧔🍎😋", audio: "st6-4" },
      { id: "st6-5", img: "img/st6-5.webp", kind: "sentence", h: "בְּתוֹךְ הַפְּרִי הָיָה זֶרַע", t: "betokh haperi hayah zera", en: "In the middle of the fruit was a seed.", pic: "🍎🌰", audio: "st6-5" },
      { id: "st6-6", img: "img/st6-6.webp", kind: "sentence", h: "וְהָאִישׁ אָמַר: זַרְעוֹ בוֹ", t: "veha'ish amar: zar'o vo", en: "And the man said, “Its seed is in it!”", pic: "🧔🗣️🌰", audio: "st6-6" },
      { id: "st6-7", img: "img/gen1-5.webp", kind: "sentence", h: "וַיְהִי עֶרֶב וַיְהִי בֹקֶר", t: "vayhi erev, vayhi voker", en: "And there was evening and there was morning.", pic: "🌇🌄", audio: "st6-7" }
    ]
  },
  {
    id: 30, unit: 6, title: "Read it yourself", heb: "יוֹם שְׁלִישִׁי",
    tip: "Genesis 1:11–13 finishes the third day. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-11-13",
    items: []
  },
  {
    id: 31, unit: 7, title: "Lights in the sky", heb: "מְאֹרֹת",
    tip: "On the fourth day God made lights to mark time. Watch the endings: ־ִים and ־וֹת make plurals. יוֹם “day” becomes יָמִים “days.” Don’t mix it up with יַמִּים “seas.”",
    items: [
      { id: "maor", img: "img/maor.webp", h: "מָאוֹר", t: "ma'or", en: "light, lamp (in the sky)", pic: "💡", audio: "maor" },
      { id: "meorot", img: "img/maor.webp", h: "מְאֹרֹת", t: "me'orot", en: "lights", pic: "💡💡", audio: "meorot" },
      { id: "ot", img: "img/ot.webp", h: "אוֹת", t: "ot", en: "sign", pic: "🪧", audio: "ot" },
      { id: "moadim", img: "img/moadim.webp", h: "מוֹעֲדִים", t: "mo'adim", en: "seasons, set times", pic: "🍂❄️🌸", audio: "moadim" },
      { id: "yamim-d", img: "img/yom.webp", h: "יָמִים", t: "yamim", en: "days", pic: "☀️☀️", audio: "yamim-d" },
      { id: "shanah", img: "img/shanim.webp", h: "שָׁנָה", t: "shanah", en: "year", pic: "📅", audio: "shanah" },
      { id: "shanim", img: "img/shanim.webp", h: "שָׁנִים", t: "shanim", en: "years", pic: "📅📅", audio: "shanim" },
      { id: "s7-hashemesh-maor-gadol", img: "img/shemesh.webp", kind: "sentence", h: "הַשֶּׁמֶשׁ מָאוֹר גָּדוֹל", t: "hashemesh ma'or gadol", en: "The sun is a big light.", pic: "☀️💡", audio: "s7-hashemesh-maor-gadol" },
      { id: "s7-hayareach-maor-katon", img: "img/yareach.webp", kind: "sentence", h: "הַיָּרֵחַ מָאוֹר קָטֹן", t: "hayareach ma'or katon", en: "The moon is a small light.", pic: "🌙💡", audio: "s7-hayareach-maor-katon" },
      { id: "s7-yamim-veshanim", img: "img/shanim.webp", kind: "sentence", h: "יָמִים וְשָׁנִים", t: "yamim veshanim", en: "Days and years.", pic: "☀️📅", audio: "s7-yamim-veshanim" }
    ]
  },
  {
    id: 32, unit: 7, title: "To shine, to rule", heb: "לְהָאִיר",
    tip: "לְ in front of a verb means “to”: לְהָאִיר “to give light,” לְהַבְדִּיל “to separate,” לִמְשֹׁל “to rule.” You met לְהַבְדִּיל’s cousin וַיַּבְדֵּל “and he separated” in verse 4.",
    items: [
      { id: "lehair", img: "img/lehair.webp", h: "לְהָאִיר", t: "leha'ir", en: "to give light", pic: "☀️⬇️", audio: "lehair" },
      { id: "lehavdil", img: "img/vayavdel.webp", h: "לְהַבְדִּיל", t: "lehavdil", en: "to separate", pic: "↔️", audio: "lehavdil" },
      { id: "limshol", img: "img/limshol.webp", h: "לִמְשֹׁל", t: "limshol", en: "to rule", pic: "👑", audio: "limshol" },
      { id: "memshelet", img: "img/limshol.webp", h: "מֶמְשֶׁלֶת", t: "memshelet", en: "rule of, ruling", pic: "👑", audio: "memshelet", quiz: false },
      { id: "vehayu", img: "img/gen1-14.webp", h: "וְהָיוּ", t: "vehayu", en: "and they will be", pic: "✨", audio: "vehayu", quiz: false },
      { id: "gen1-14", img: "img/gen1-14.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים", t: "vayomer elohim yehi me'orot birkia hashamayim lehavdil bein hayom uvein halaylah, vehayu le'otot ulemo'adim uleyamim veshanim", en: "And God said, “Let there be lights in the expanse of the heavens to separate the day from the night. And let them be for signs and for seasons, and for days and years, (Genesis 1:14)", pic: "☀️🌙⭐", audio: "gen1-14" },
      { id: "gen1-15", img: "img/lehair.webp", kind: "sentence", h: "וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן", t: "vehayu lim'orot birkia hashamayim leha'ir al-ha'arets. vayhi khen", en: "and let them be lights in the expanse of the heavens to give light upon the earth.” And it was so. (Genesis 1:15)", pic: "☀️⬇️🌍", audio: "gen1-15" }
    ]
  },
  {
    id: 33, unit: 7, title: "The great and the small", heb: "הַמָּאוֹר הַגָּדֹל",
    tip: "In Hebrew the describing word comes after the noun, and both get הַ: הַמָּאוֹר הַגָּדֹל is “the light, the great one,” the greater light. שְׁנֵי means “two of.”",
    items: [
      { id: "shnei", img: "img/yeladim.webp", h: "שְׁנֵי", t: "shnei", en: "two (of)", pic: "2️⃣", audio: "shnei" },
      { id: "vayiten", img: "img/vayiten.webp", h: "וַיִּתֵּן", t: "vayiten", en: "and he set, and he gave", pic: "🤲⭐", audio: "vayiten" },
      { id: "otam", img: "img/kochavim.webp", h: "אֹתָם", t: "otam", en: "them", pic: "👉👉", audio: "otam", quiz: false },
      { id: "revii", img: "img/revii.webp", h: "רְבִיעִי", t: "revi'i", en: "fourth", pic: "4️⃣", audio: "revii" },
      { id: "s7-hamaor-hagadol-layom", img: "img/shemesh.webp", kind: "sentence", h: "הַמָּאוֹר הַגָּדוֹל לַיּוֹם", t: "hama'or hagadol layom", en: "The big light is for the day.", pic: "☀️", audio: "s7-hamaor-hagadol-layom" },
      { id: "s7-shnei-yeladim", img: "img/yeladim.webp", kind: "sentence", h: "שְׁנֵי יְלָדִים", t: "shnei yeladim", en: "Two boys.", pic: "👦👦", audio: "s7-shnei-yeladim" },
      { id: "gen1-16", img: "img/gen1-16.webp", kind: "sentence", h: "וַיַּעַשׂ אֱלֹהִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים", t: "vaya'as elohim et-shnei hame'orot hagedolim, et-hama'or hagadol lememshelet hayom, ve'et-hama'or hakaton lememshelet halaylah, ve'et hakokhavim", en: "And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars. (Genesis 1:16)", pic: "☀️🌙⭐", audio: "gen1-16" },
      { id: "gen1-17", img: "img/vayiten.webp", kind: "sentence", h: "וַיִּתֵּן אֹתָם אֱלֹהִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ", t: "vayiten otam elohim birkia hashamayim leha'ir al-ha'arets", en: "And God set them in the expanse of the heavens to give light on the earth, (Genesis 1:17)", pic: "🤲⭐🌍", audio: "gen1-17" },
      { id: "gen1-18", img: "img/vayavdel.webp", kind: "sentence", h: "וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹהִים כִּי־טוֹב", t: "velimshol bayom uvalaylah, ulehavdil bein ha'or uvein hachoshekh. vayar elohim ki-tov", en: "to rule over the day and over the night, and to separate the light from the darkness. And God saw that it was good. (Genesis 1:18)", pic: "👑☀️🌙", audio: "gen1-18" },
      { id: "gen1-19", img: "img/revii.webp", kind: "sentence", h: "וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי", t: "vayhi erev, vayhi voker, yom revi'i", en: "And there was evening and there was morning, the fourth day. (Genesis 1:19)", pic: "🌇🌄4️⃣", audio: "gen1-19" }
    ]
  },
  {
    id: 34, unit: 7, title: "The night sky", heb: "הַיָּרֵחַ וְהַכּוֹכָבִים",
    tip: "A short story using only words you know. Read each line and see if you understand it before you check.",
    items: [
      { id: "st7-1", img: "img/st7-1.webp", kind: "sentence", h: "בָּעֶרֶב הַיֶּלֶד יָשַׁב עַל הָאָרֶץ", t: "ba'erev hayeled yashav al ha'arets", en: "In the evening the boy sat on the ground.", pic: "🌇👦", audio: "st7-1" },
      { id: "st7-2", img: "img/st7-2.webp", kind: "sentence", h: "הַיֶּלֶד רָאָה אֶת הַיָּרֵחַ", t: "hayeled ra'ah et hayareach", en: "The boy saw the moon.", pic: "👦🌙", audio: "st7-2" },
      { id: "st7-3", img: "img/yareach.webp", kind: "sentence", h: "הַיָּרֵחַ מָאוֹר קָטֹן", t: "hayareach ma'or katon", en: "The moon is a small light.", pic: "🌙💡", audio: "st7-3" },
      { id: "st7-4", img: "img/kochavim.webp", kind: "sentence", h: "וְהַיֶּלֶד רָאָה כּוֹכָבִים", t: "vehayeled ra'ah kokhavim", en: "And the boy saw stars.", pic: "👦⭐⭐", audio: "st7-4" },
      { id: "st7-5", img: "img/st7-5.webp", kind: "sentence", h: "הָאָב אָמַר: אֱלֹהִים עָשָׂה אֹתָם", t: "ha'av amar: elohim asah otam", en: "The father said, “God made them.”", pic: "🧔🗣️⭐", audio: "st7-5" },
      { id: "st7-6", img: "img/s3-shemesh-bashamayim.webp", kind: "sentence", h: "בַּבֹּקֶר הַשֶּׁמֶשׁ בַּשָּׁמַיִם", t: "baboker hashemesh bashamayim", en: "In the morning the sun is in the sky.", pic: "🌄☀️", audio: "st7-6" },
      { id: "st7-7", img: "img/st7-7.webp", kind: "sentence", h: "הַיֶּלֶד אָמַר: טוֹב", t: "hayeled amar: tov", en: "The boy said, “Good!”", pic: "👦😊", audio: "st7-7" }
    ]
  },
  {
    id: 35, unit: 7, title: "Read it yourself", heb: "יוֹם רְבִיעִי",
    tip: "Genesis 1:14–19 is the fourth day. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-14-19",
    items: []
  },
  {
    id: 36, unit: 8, title: "Every living thing", heb: "נֶפֶשׁ חַיָּה",
    tip: "On the fifth day God filled the seas and the sky. נֶפֶשׁ חַיָּה is “a living soul,” a living creature. כָּל in front of a noun means “all” or “every.”",
    items: [
      { id: "nefesh", img: "img/nefesh.webp", h: "נֶפֶשׁ", t: "nefesh", en: "soul, creature", pic: "🐟🐦", audio: "nefesh" },
      { id: "chayah", img: "img/nefesh.webp", h: "חַיָּה", t: "chayah", en: "living (thing)", pic: "🐾", audio: "chayah" },
      { id: "of", img: "img/of.webp", h: "עוֹף", t: "of", en: "birds, flying things", pic: "🐦🐦", audio: "of" },
      { id: "kanaf", img: "img/kanaf.webp", h: "כָּנָף", t: "kanaf", en: "wing", pic: "🪽", audio: "kanaf" },
      { id: "tanninim", img: "img/tanninim.webp", h: "תַּנִּינִם", t: "taninim", en: "great sea creatures", pic: "🐋", audio: "tanninim" },
      { id: "kol", img: "img/yeladim.webp", h: "כָּל", t: "kol", en: "all, every", pic: "👨‍👩‍👧‍👦", audio: "kol" },
      { id: "s8-kol-hayeladim", img: "img/yeladim.webp", kind: "sentence", h: "כָּל הַיְלָדִים", t: "kol hayeladim", en: "All the boys.", pic: "👦👦👦", audio: "s8-kol-hayeladim" },
      { id: "s8-haof-bashamayim", img: "img/of.webp", kind: "sentence", h: "הָעוֹף בַּשָּׁמַיִם", t: "ha'of bashamayim", en: "The birds are in the sky.", pic: "🐦☁️", audio: "s8-haof-bashamayim" },
      { id: "s8-hatanninim-bayam", img: "img/tanninim.webp", kind: "sentence", h: "הַתַּנִּינִם בַּיָּם", t: "hataninim bayam", en: "The sea creatures are in the sea.", pic: "🐋🌊", audio: "s8-hatanninim-bayam" }
    ]
  },
  {
    id: 37, unit: 8, title: "Swarm and fly", heb: "יִשְׁרְצוּ הַמַּיִם",
    tip: "Hebrew loves to repeat a root: יִשְׁרְצוּ … שֶׁרֶץ is “let them swarm … a swarm,” and עוֹף יְעוֹפֵף is “let flyers fly.” וַיִּבְרָא is the storytelling form of בָּרָא “he created.”",
    items: [
      { id: "sherets", img: "img/sherets.webp", h: "שֶׁרֶץ", t: "sherets", en: "swarm, swarming things", pic: "🐟🐟🐟", audio: "sherets" },
      { id: "yishretsu", img: "img/sherets.webp", h: "יִשְׁרְצוּ", t: "yishretsu", en: "let (them) swarm", pic: "🐟🐟", audio: "yishretsu", quiz: false },
      { id: "yeofef", img: "img/of.webp", h: "יְעוֹפֵף", t: "ye'ofef", en: "let (it) fly", pic: "🐦➡️", audio: "yeofef", quiz: false },
      { id: "romeset", img: "img/sherets.webp", h: "רֹמֶשֶׂת", t: "romeset", en: "moving, creeping", pic: "🐛", audio: "romeset" },
      { id: "vayivra", img: "img/bara.webp", h: "וַיִּבְרָא", t: "vayivra", en: "and he created", pic: "✨", audio: "vayivra" },
      { id: "gen1-20", img: "img/gen1-20.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים יִשְׁרְצוּ הַמַּיִם שֶׁרֶץ נֶפֶשׁ חַיָּה וְעוֹף יְעוֹפֵף עַל־הָאָרֶץ עַל־פְּנֵי רְקִיעַ הַשָּׁמָיִם", t: "vayomer elohim yishretsu hamayim sherets nefesh chayah, ve'of ye'ofef al-ha'arets al-penei rekia hashamayim", en: "And God said, “Let the waters swarm with swarms of living creatures, and let birds fly above the earth across the expanse of the heavens.” (Genesis 1:20)", pic: "🐟🐦🌊", audio: "gen1-20" },
      { id: "gen1-21", img: "img/tanninim.webp", kind: "sentence", h: "וַיִּבְרָא אֱלֹהִים אֶת־הַתַּנִּינִם הַגְּדֹלִים וְאֵת כָּל־נֶפֶשׁ הַחַיָּה הָרֹמֶשֶׂת אֲשֶׁר שָׁרְצוּ הַמַּיִם לְמִינֵהֶם וְאֵת כָּל־עוֹף כָּנָף לְמִינֵהוּ וַיַּרְא אֱלֹהִים כִּי־טוֹב", t: "vayivra elohim et-hataninim hagedolim, ve'et kol-nefesh hachayah haromeset asher shartsu hamayim leminehem, ve'et kol-of kanaf lemineihu. vayar elohim ki-tov", en: "So God created the great sea creatures and every living creature that moves, with which the waters swarm, according to their kinds, and every winged bird according to its kind. And God saw that it was good. (Genesis 1:21)", pic: "🐋🐦👍", audio: "gen1-21" }
    ]
  },
  {
    id: 38, unit: 8, title: "Be fruitful", heb: "פְּרוּ וּרְבוּ",
    tip: "God’s first blessing is a command to a group: פְּרוּ “be fruitful,” וּרְבוּ “and multiply,” וּמִלְאוּ “and fill.” The ־וּ ending means you are talking to more than one.",
    items: [
      { id: "vayvarekh", img: "img/vayvarekh.webp", h: "וַיְבָרֶךְ", t: "vayvarekh", en: "and he blessed", pic: "🙌", audio: "vayvarekh" },
      { id: "lemor", img: "img/amar.webp", h: "לֵאמֹר", t: "lemor", en: "saying", pic: "🗣️", audio: "lemor", quiz: false },
      { id: "peru", img: "img/peru.webp", h: "פְּרוּ", t: "peru", en: "be fruitful!", pic: "🐣", audio: "peru" },
      { id: "urevu", img: "img/peru.webp", h: "וּרְבוּ", t: "urevu", en: "and multiply!", pic: "🐣🐣", audio: "urevu" },
      { id: "umilu", img: "img/umilu.webp", h: "וּמִלְאוּ", t: "umil'u", en: "and fill!", pic: "🌊🐟", audio: "umilu" },
      { id: "yirev", img: "img/peru.webp", h: "יִרֶב", t: "yirev", en: "let (it) multiply", pic: "🐦🐦", audio: "yirev", quiz: false },
      { id: "chamishi", img: "img/chamishi.webp", h: "חֲמִישִׁי", t: "chamishi", en: "fifth", pic: "5️⃣", audio: "chamishi" },
      { id: "s8-peru-urevu", img: "img/peru.webp", kind: "sentence", h: "פְּרוּ וּרְבוּ", t: "peru urevu", en: "Be fruitful and multiply.", pic: "🐣🐣", audio: "s8-peru-urevu" },
      { id: "gen1-22", img: "img/umilu.webp", kind: "sentence", h: "וַיְבָרֶךְ אֹתָם אֱלֹהִים לֵאמֹר פְּרוּ וּרְבוּ וּמִלְאוּ אֶת־הַמַּיִם בַּיַּמִּים וְהָעוֹף יִרֶב בָּאָרֶץ", t: "vayvarekh otam elohim lemor: peru urevu umil'u et-hamayim bayamim, veha'of yirev ba'arets", en: "And God blessed them, saying, “Be fruitful and multiply and fill the waters in the seas, and let birds multiply on the earth.” (Genesis 1:22)", pic: "🙌🐟🐦", audio: "gen1-22" },
      { id: "gen1-23", img: "img/chamishi.webp", kind: "sentence", h: "וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם חֲמִישִׁי", t: "vayhi erev, vayhi voker, yom chamishi", en: "And there was evening and there was morning, the fifth day. (Genesis 1:23)", pic: "🌇🌄5️⃣", audio: "gen1-23" }
    ]
  },
  {
    id: 39, unit: 8, title: "By the sea", heb: "אֶל הַיָּם",
    tip: "A short story using only words you know. Read each line and see if you understand it before you check.",
    items: [
      { id: "st8-1", img: "img/st8-1.webp", kind: "sentence", h: "הָאִישׁ הָלַךְ אֶל הַיָּם", t: "ha'ish halakh el hayam", en: "The man walked to the sea.", pic: "🧔🌊", audio: "st8-1" },
      { id: "st8-2", img: "img/st8-2.webp", kind: "sentence", h: "הוּא רָאָה דָּג גָּדוֹל", t: "hu ra'ah dag gadol", en: "He saw a big fish.", pic: "🧔🐟", audio: "st8-2" },
      { id: "st8-3", img: "img/of.webp", kind: "sentence", h: "וְהוּא רָאָה עוֹף עַל הַמַּיִם", t: "vehu ra'ah of al hamayim", en: "And he saw birds over the water.", pic: "🐦🌊", audio: "st8-3" },
      { id: "st8-4", img: "img/dag.webp", kind: "sentence", h: "הַיָּם טוֹב לַדָּג", t: "hayam tov ladag", en: "The sea is good for the fish.", pic: "🌊🐟👍", audio: "st8-4" },
      { id: "st8-5", img: "img/s4-erev-ish-yashav.webp", kind: "sentence", h: "בָּעֶרֶב הָאִישׁ יָשַׁב בַּבַּיִת", t: "ba'erev ha'ish yashav babayit", en: "In the evening the man sat in the house.", pic: "🌇🧔🏠", audio: "st8-5" },
      { id: "st8-6", img: "img/nefesh.webp", kind: "sentence", h: "הוּא אָמַר: אֱלֹהִים בָּרָא כָּל נֶפֶשׁ חַיָּה", t: "hu amar: elohim bara kol nefesh chayah", en: "He said, “God created every living creature.”", pic: "🧔🗣️🐟🐦", audio: "st8-6" },
      { id: "st8-7", img: "img/gen1-5.webp", kind: "sentence", h: "וַיְהִי עֶרֶב וַיְהִי בֹקֶר", t: "vayhi erev, vayhi voker", en: "And there was evening and there was morning.", pic: "🌇🌄", audio: "st6-7" }
    ]
  },
  {
    id: 40, unit: 8, title: "Read it yourself", heb: "יוֹם חֲמִישִׁי",
    tip: "Genesis 1:20–23 is the fifth day. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-20-23",
    items: []
  },
  {
    id: 41, unit: 9, title: "Animals of the land", heb: "בְּהֵמָה וָרֶמֶשׂ",
    tip: "On the sixth day the land brings out its animals: בְּהֵמָה (tame animals, livestock), רֶמֶשׂ (creeping things), and חַיַּת הָאָרֶץ (wild animals, “living things of the earth”).",
    items: [
      { id: "behemah", img: "img/behemah.webp", h: "בְּהֵמָה", t: "behemah", en: "livestock, animal", pic: "🐄", audio: "behemah" },
      { id: "remes", img: "img/remes.webp", h: "רֶמֶשׂ", t: "remes", en: "creeping things", pic: "🦎", audio: "remes" },
      { id: "chayat-haarets", img: "img/chayat-haarets.webp", h: "חַיַּת הָאָרֶץ", t: "chayat ha'arets", en: "wild animals, beasts of the earth", pic: "🦁", audio: "chayat-haarets" },
      { id: "adamah", img: "img/adamah.webp", h: "אֲדָמָה", t: "adamah", en: "ground, soil", pic: "🟫", audio: "adamah" },
      { id: "totse", img: "img/gen1-24.webp", h: "תּוֹצֵא", t: "totse", en: "let (it) bring out", pic: "⬆️", audio: "totse", quiz: false },
      { id: "leminah", img: "img/min.webp", h: "לְמִינָהּ", t: "leminah", en: "after its kind", pic: "🐄🐄", audio: "leminah", quiz: false },
      { id: "s9-hasus-behemah", img: "img/sus.webp", kind: "sentence", h: "הַסּוּס בְּהֵמָה", t: "hasus behemah", en: "The horse is an animal.", pic: "🐎", audio: "s9-hasus-behemah" },
      { id: "s9-hanachash-al-haadamah", img: "img/nachash.webp", kind: "sentence", h: "הַנָּחָשׁ עַל הָאֲדָמָה", t: "hanachash al ha'adamah", en: "The snake is on the ground.", pic: "🐍🟫", audio: "s9-hanachash-al-haadamah" },
      { id: "gen1-24", img: "img/gen1-24.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים תּוֹצֵא הָאָרֶץ נֶפֶשׁ חַיָּה לְמִינָהּ בְּהֵמָה וָרֶמֶשׂ וְחַיְתוֹ־אֶרֶץ לְמִינָהּ וַיְהִי־כֵן", t: "vayomer elohim totse ha'arets nefesh chayah leminah, behemah varemes vechayto-erets leminah. vayhi khen", en: "And God said, “Let the earth bring forth living creatures according to their kinds—livestock and creeping things and beasts of the earth according to their kinds.” And it was so. (Genesis 1:24)", pic: "🐄🦎🦁", audio: "gen1-24" },
      { id: "gen1-25", img: "img/chayat-haarets.webp", kind: "sentence", h: "וַיַּעַשׂ אֱלֹהִים אֶת־חַיַּת הָאָרֶץ לְמִינָהּ וְאֶת־הַבְּהֵמָה לְמִינָהּ וְאֵת כָּל־רֶמֶשׂ הָאֲדָמָה לְמִינֵהוּ וַיַּרְא אֱלֹהִים כִּי־טוֹב", t: "vaya'as elohim et-chayat ha'arets leminah, ve'et-habehemah leminah, ve'et kol-remes ha'adamah lemineihu. vayar elohim ki-tov", en: "And God made the beasts of the earth according to their kinds and the livestock according to their kinds, and everything that creeps on the ground according to its kind. And God saw that it was good. (Genesis 1:25)", pic: "🦁🐄👍", audio: "gen1-25" }
    ]
  },
  {
    id: 42, unit: 9, title: "In our image", heb: "בְּצַלְמֵנוּ",
    tip: "God speaks in a new way: נַעֲשֶׂה “let us make.” The ending ־נוּ means “our”: בְּצַלְמֵנוּ “in our image,” כִּדְמוּתֵנוּ “after our likeness.” אָדָם means a human being, or humankind.",
    items: [
      { id: "adam", img: "img/adam.webp", h: "אָדָם", t: "adam", en: "human, humankind", pic: "🧑‍🤝‍🧑", audio: "adam" },
      { id: "tselem", img: "img/tselem.webp", h: "צֶלֶם", t: "tselem", en: "image", pic: "🪞", audio: "tselem" },
      { id: "demut", img: "img/tselem.webp", h: "דְּמוּת", t: "demut", en: "likeness", pic: "🪞", audio: "demut" },
      { id: "naaseh", img: "img/asah.webp", h: "נַעֲשֶׂה", t: "na'aseh", en: "let us make", pic: "🛠️", audio: "naaseh" },
      { id: "betsalmenu", img: "img/tselem.webp", h: "בְּצַלְמֵנוּ", t: "betsalmenu", en: "in our image", pic: "🪞", audio: "betsalmenu", quiz: false },
      { id: "kidmutenu", img: "img/tselem.webp", h: "כִּדְמוּתֵנוּ", t: "kidmutenu", en: "after our likeness", pic: "🪞", audio: "kidmutenu", quiz: false },
      { id: "veyirdu", img: "img/limshol.webp", h: "וְיִרְדּוּ", t: "veyirdu", en: "and let them rule", pic: "👑", audio: "veyirdu", quiz: false },
      { id: "s9-naaseh-lechem", img: "img/s3-ish-asah-lechem.webp", kind: "sentence", h: "נַעֲשֶׂה לֶחֶם", t: "na'aseh lechem", en: "Let us make bread.", pic: "🍞", audio: "s9-naaseh-lechem" },
      { id: "gen1-26", img: "img/gen1-26.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ כִּדְמוּתֵנוּ וְיִרְדּוּ בִדְגַת הַיָּם וּבְעוֹף הַשָּׁמַיִם וּבַבְּהֵמָה וּבְכָל־הָאָרֶץ וּבְכָל־הָרֶמֶשׂ הָרֹמֵשׂ עַל־הָאָרֶץ", t: "vayomer elohim na'aseh adam betsalmenu kidmutenu, veyirdu vidgat hayam uve'of hashamayim uvabehemah uvekhol-ha'arets uvekhol-haremes haromes al-ha'arets", en: "Then God said, “Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth.” (Genesis 1:26)", pic: "🧑‍🤝‍🧑🐟🐦🐄", audio: "gen1-26" }
    ]
  },
  {
    id: 43, unit: 9, title: "Male and female", heb: "זָכָר וּנְקֵבָה",
    tip: "Small endings stand for people: אֹתוֹ “him,” אֹתָם “them,” לָהֶם “to them.” God blesses the man and woman with the same words he spoke to the fish and birds: פְּרוּ וּרְבוּ.",
    items: [
      { id: "zachar", img: "img/ish.webp", h: "זָכָר", t: "zakhar", en: "male", pic: "👨", audio: "zachar" },
      { id: "nekevah", img: "img/ishah.webp", h: "נְקֵבָה", t: "nekevah", en: "female", pic: "👩", audio: "nekevah" },
      { id: "oto", img: "img/s3-ish-raah.webp", h: "אֹתוֹ", t: "oto", en: "him", pic: "👉👨", audio: "oto" },
      { id: "lahem", img: "img/s3-hu-amar-lo.webp", h: "לָהֶם", t: "lahem", en: "to them", pic: "🗣️👥", audio: "lahem" },
      { id: "redu", img: "img/limshol.webp", h: "רְדוּ", t: "redu", en: "rule! (have dominion)", pic: "👑", audio: "redu" },
      { id: "vechivshuha", img: "img/adamah.webp", h: "וְכִבְשֻׁהָ", t: "vekhivshuha", en: "and subdue it", pic: "🌍", audio: "vechivshuha", quiz: false },
      { id: "s9-ish-amar-lahem", img: "img/s3-hu-amar-lo.webp", kind: "sentence", h: "הָאִישׁ אָמַר לָהֶם", t: "ha'ish amar lahem", en: "The man said to them.", pic: "🧔🗣️👥", audio: "s9-ish-amar-lahem" },
      { id: "s9-av-raah-oto", img: "img/s3-ish-raah.webp", kind: "sentence", h: "הָאָב רָאָה אֹתוֹ", t: "ha'av ra'ah oto", en: "The father saw him.", pic: "🧔👀👦", audio: "s9-av-raah-oto" },
      { id: "gen1-27", img: "img/gen1-27.webp", kind: "sentence", h: "וַיִּבְרָא אֱלֹהִים אֶת־הָאָדָם בְּצַלְמוֹ בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ זָכָר וּנְקֵבָה בָּרָא אֹתָם", t: "vayivra elohim et-ha'adam betsalmo, betselem elohim bara oto, zakhar unekevah bara otam", en: "So God created man in his own image, in the image of God he created him; male and female he created them. (Genesis 1:27)", pic: "👨👩✨", audio: "gen1-27" },
      { id: "gen1-28", img: "img/gen1-26.webp", kind: "sentence", h: "וַיְבָרֶךְ אֹתָם אֱלֹהִים וַיֹּאמֶר לָהֶם אֱלֹהִים פְּרוּ וּרְבוּ וּמִלְאוּ אֶת־הָאָרֶץ וְכִבְשֻׁהָ וּרְדוּ בִּדְגַת הַיָּם וּבְעוֹף הַשָּׁמַיִם וּבְכָל־חַיָּה הָרֹמֶשֶׂת עַל־הָאָרֶץ", t: "vayvarekh otam elohim, vayomer lahem elohim: peru urevu umil'u et-ha'arets vekhivshuha, uredu bidgat hayam uve'of hashamayim uvekhol-chayah haromeset al-ha'arets", en: "And God blessed them. And God said to them, “Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth.” (Genesis 1:28)", pic: "🙌👨👩🌍", audio: "gen1-28" }
    ]
  },
  {
    id: 44, unit: 9, title: "Out to the land", heb: "בְּצֶלֶם אֱלֹהִים",
    tip: "A short story using only words you know. Read each line and see if you understand it before you check.",
    items: [
      { id: "st9-1", img: "img/st9-1.webp", kind: "sentence", h: "בַּבֹּקֶר הָאִישׁ הָלַךְ אֶל הָאֲדָמָה", t: "baboker ha'ish halakh el ha'adamah", en: "In the morning the man walked to the farmland.", pic: "🌄🧔🟫", audio: "st9-1" },
      { id: "st9-2", img: "img/behemah.webp", kind: "sentence", h: "הוּא רָאָה בְּהֵמָה וָרֶמֶשׂ", t: "hu ra'ah behemah varemes", en: "He saw animals and creeping things.", pic: "🐄🦎", audio: "st9-2" },
      { id: "st9-3", img: "img/ishah.webp", kind: "sentence", h: "הָאִשָּׁה בַּבַּיִת", t: "ha'ishah babayit", en: "The woman is in the house.", pic: "👩🏠", audio: "st9-3" },
      { id: "st9-4", img: "img/akhal.webp", kind: "sentence", h: "הַיֶּלֶד אָכַל לֶחֶם", t: "hayeled akhal lechem", en: "The boy ate bread.", pic: "👦🍞", audio: "st9-4" },
      { id: "st9-5", img: "img/st9-5.webp", kind: "sentence", h: "בָּעֶרֶב הָאִישׁ אָמַר לָהֶם: אֱלֹהִים בָּרָא אֶת הָאָדָם", t: "ba'erev ha'ish amar lahem: elohim bara et ha'adam", en: "In the evening the man said to them, “God created humankind.”", pic: "🧔🗣️👩👦", audio: "st9-5" },
      { id: "st9-6", img: "img/tselem.webp", kind: "sentence", h: "בְּצֶלֶם אֱלֹהִים בָּרָא אֹתָם", t: "betselem elohim bara otam", en: "In the image of God he created them.", pic: "✨🧑‍🤝‍🧑", audio: "st9-6" },
      { id: "st9-7", img: "img/s4-vayar-ki-tov.webp", kind: "sentence", h: "וַיַּרְא כִּי טוֹב", t: "vayar ki tov", en: "And he saw that it was good.", pic: "👀👍", audio: "s4-vayar-ki-tov" }
    ]
  },
  {
    id: 45, unit: 9, title: "Read it yourself", heb: "נַעֲשֶׂה אָדָם",
    tip: "Genesis 1:24–28 tells how God made the animals and then people, in his image. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-24-28",
    items: []
  },
  {
    id: 46, unit: 10, title: "Food to eat", heb: "הִנֵּה נָתַתִּי לָכֶם",
    tip: "God speaks to the people he made: הִנֵּה “look!” נָתַתִּי “I have given.” The ending ־תִּי means “I”: נָתַתִּי is “I gave,” where וַיִּתֵּן was “and he gave.” לָכֶם means “to you” (more than one person).",
    items: [
      { id: "hinneh", img: "img/gen1-29.webp", h: "הִנֵּה", t: "hineh", en: "behold, look", pic: "👀", audio: "hinneh" },
      { id: "natati", img: "img/gen1-29.webp", h: "נָתַתִּי", t: "natati", en: "I have given", pic: "🤲", audio: "natati" },
      { id: "lakhem", img: "img/gen1-29.webp", h: "לָכֶם", t: "lakhem", en: "to you (plural)", pic: "👉👥", audio: "lakhem" },
      { id: "okhlah", img: "img/okhlah.webp", h: "אָכְלָה", t: "okhlah", en: "food", pic: "🍎🍞", audio: "okhlah" },
      { id: "yerek", img: "img/deshe.webp", h: "יֶרֶק", t: "yerek", en: "green plants, greenery", pic: "🥬", audio: "yerek" },
      { id: "zorea", img: "img/zera.webp", h: "זֹרֵעַ", t: "zorea", en: "yielding seed", pic: "🌱", audio: "zorea", quiz: false },
      { id: "yihyeh", img: "img/okhlah.webp", h: "יִהְיֶה", t: "yihyeh", en: "it will be", pic: "➡️", audio: "yihyeh", quiz: false },
      { id: "s10-hinneh-lechem", img: "img/lechem.webp", kind: "sentence", h: "הִנֵּה לֶחֶם", t: "hineh lechem", en: "Look, here is bread.", pic: "👀🍞", audio: "s10-hinneh-lechem" },
      { id: "s10-natati-lakhem-lechem", img: "img/st10-2.webp", kind: "sentence", h: "נָתַתִּי לָכֶם לֶחֶם", t: "natati lakhem lechem", en: "I have given you bread.", pic: "🤲🍞", audio: "s10-natati-lakhem-lechem" },
      { id: "s10-hapri-leokhlah", img: "img/peri.webp", kind: "sentence", h: "הַפְּרִי לְאָכְלָה", t: "haperi le'okhlah", en: "The fruit is for food.", pic: "🍎", audio: "s10-hapri-leokhlah" },
      { id: "gen1-29", img: "img/gen1-29.webp", kind: "sentence", h: "וַיֹּאמֶר אֱלֹהִים הִנֵּה נָתַתִּי לָכֶם אֶת־כָּל־עֵשֶׂב זֹרֵעַ זֶרַע אֲשֶׁר עַל־פְּנֵי כָל־הָאָרֶץ וְאֶת־כָּל־הָעֵץ אֲשֶׁר־בּוֹ פְרִי־עֵץ זֹרֵעַ זָרַע לָכֶם יִהְיֶה לְאָכְלָה", t: "vayomer elohim: hineh natati lakhem et-kol-esev zorea zera asher al-penei khol-ha'arets, ve'et-kol-ha'ets asher-bo feri-ets zorea zara, lakhem yihyeh le'okhlah", en: "And God said, “Behold, I have given you every plant yielding seed that is on the face of all the earth, and every tree with seed in its fruit. You shall have them for food. (Genesis 1:29)", pic: "🧑‍🤝‍🧑🌾🍎", audio: "gen1-29" }
    ]
  },
  {
    id: 47, unit: 10, title: "Very good", heb: "טוֹב מְאֹד",
    tip: "Every day God saw that it was טוֹב “good.” On the sixth day, when he looked at everything he had made, it was טוֹב מְאֹד “very good.” מְאֹד comes after the word it makes stronger.",
    items: [
      { id: "meod", img: "img/gen1-31.webp", h: "מְאֹד", t: "me'od", en: "very", pic: "‼️", audio: "meod" },
      { id: "shishi", img: "img/gen1-31.webp", h: "שִׁשִּׁי", t: "shishi", en: "sixth", pic: "6️⃣", audio: "shishi" },
      { id: "vehinneh", img: "img/gen1-31.webp", h: "וְהִנֵּה", t: "vehineh", en: "and behold", pic: "👀", audio: "vehinneh", quiz: false },
      { id: "romes", img: "img/remes.webp", h: "רוֹמֵשׂ", t: "romes", en: "creeping, moving", pic: "🦎", audio: "romes", quiz: false },
      { id: "s10-tov-meod", img: "img/s4-vayar-ki-tov.webp", kind: "sentence", h: "טוֹב מְאֹד", t: "tov me'od", en: "Very good.", pic: "👍👍", audio: "s10-tov-meod" },
      { id: "s10-habayit-gadol-meod", img: "img/bayit.webp", kind: "sentence", h: "הַבַּיִת גָּדוֹל מְאֹד", t: "habayit gadol me'od", en: "The house is very big.", pic: "🏠⬆️", audio: "s10-habayit-gadol-meod" },
      { id: "s10-yom-hashishi", img: "img/gen1-31.webp", kind: "sentence", h: "יוֹם הַשִּׁשִּׁי", t: "yom hashishi", en: "the sixth day", pic: "6️⃣☀️", audio: "s10-yom-hashishi" },
      { id: "gen1-30", img: "img/gen1-30.webp", kind: "sentence", h: "וּלְכָל־חַיַּת הָאָרֶץ וּלְכָל־עוֹף הַשָּׁמַיִם וּלְכֹל רוֹמֵשׂ עַל־הָאָרֶץ אֲשֶׁר־בּוֹ נֶפֶשׁ חַיָּה אֶת־כָּל־יֶרֶק עֵשֶׂב לְאָכְלָה וַיְהִי־כֵן", t: "ulekhol-chayat ha'arets ulekhol-of hashamayim ulekhol romes al-ha'arets asher-bo nefesh chayah, et-kol-yerek esev le'okhlah. vayhi-khen", en: "And to every beast of the earth and to every bird of the heavens and to everything that creeps on the earth, everything that has the breath of life, I have given every green plant for food.” And it was so. (Genesis 1:30)", pic: "🦁🐦🌿", audio: "gen1-30" },
      { id: "gen1-31", img: "img/gen1-31.webp", kind: "sentence", h: "וַיַּרְא אֱלֹהִים אֶת־כָּל־אֲשֶׁר עָשָׂה וְהִנֵּה־טוֹב מְאֹד וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם הַשִּׁשִּׁי", t: "vayar elohim et-kol-asher asah, vehineh-tov me'od. vayhi-erev vayhi-voker yom hashishi", en: "And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day. (Genesis 1:31)", pic: "🌍✨👍", audio: "gen1-31" }
    ]
  },
  {
    id: 48, unit: 10, title: "The seventh day", heb: "יוֹם הַשְּׁבִיעִי",
    tip: "Chapter 2 begins. The heavens and the earth are finished, and on the seventh day God rests. שָׁבַת “he stopped, rested” comes from the same root as שַׁבָּת, the Sabbath. וַיְקַדֵּשׁ means “and he made holy,” set apart as special.",
    items: [
      { id: "vaykhulu", img: "img/gen2-1.webp", h: "וַיְכֻלּוּ", t: "vaykhulu", en: "and they were finished", pic: "✅", audio: "vaykhulu" },
      { id: "tsava", img: "img/gen2-1.webp", h: "צָבָא", t: "tsava", en: "host, army (everything in them)", pic: "✨✨✨", audio: "tsava" },
      { id: "shevii", img: "img/gen2-2.webp", h: "שְׁבִיעִי", t: "shevi'i", en: "seventh", pic: "7️⃣", audio: "shevii" },
      { id: "melakhah", img: "img/melakhah.webp", h: "מְלָאכָה", t: "melakhah", en: "work", pic: "🔨", audio: "melakhah" },
      { id: "vayishbot", img: "img/shavat.webp", h: "וַיִּשְׁבֹּת", t: "vayishbot", en: "and he rested", pic: "😌", audio: "vayishbot" },
      { id: "shavat", img: "img/shavat.webp", h: "שָׁבַת", t: "shavat", en: "he rested", pic: "😌", audio: "shavat" },
      { id: "vaykadesh", img: "img/gen2-3.webp", h: "וַיְקַדֵּשׁ", t: "vaykadesh", en: "and he made holy", pic: "✨", audio: "vaykadesh" },
      { id: "s10-ish-asah-melakhah", img: "img/melakhah.webp", kind: "sentence", h: "הָאִישׁ עָשָׂה מְלָאכָה", t: "ha'ish asah melakhah", en: "The man did work.", pic: "🧔🔨", audio: "s10-ish-asah-melakhah" },
      { id: "s10-bayom-hashevii-shavat", img: "img/shavat.webp", kind: "sentence", h: "בַּיּוֹם הַשְּׁבִיעִי הוּא שָׁבַת", t: "bayom hashevi'i hu shavat", en: "On the seventh day he rested.", pic: "7️⃣😌", audio: "s10-bayom-hashevii-shavat" },
      { id: "gen2-1", img: "img/gen2-1.webp", kind: "sentence", h: "וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל־צְבָאָם", t: "vaykhulu hashamayim veha'arets vekhol-tseva'am", en: "Thus the heavens and the earth were finished, and all the host of them. (Genesis 2:1)", pic: "🌌🌍✅", audio: "gen2-1" },
      { id: "gen2-2", img: "img/gen2-2.webp", kind: "sentence", h: "וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל־מְלַאכְתּוֹ אֲשֶׁר עָשָׂה", t: "vaykhal elohim bayom hashevi'i melakhto asher asah, vayishbot bayom hashevi'i mikol-melakhto asher asah", en: "And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done. (Genesis 2:2)", pic: "7️⃣😌", audio: "gen2-2" },
      { id: "gen2-3", img: "img/gen2-3.webp", kind: "sentence", h: "וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ כִּי בוֹ שָׁבַת מִכָּל־מְלַאכְתּוֹ אֲשֶׁר־בָּרָא אֱלֹהִים לַעֲשׂוֹת", t: "vayvarekh elohim et-yom hashevi'i vaykadesh oto, ki vo shavat mikol-melakhto asher-bara elohim la'asot", en: "So God blessed the seventh day and made it holy, because on it God rested from all his work that he had done in creation. (Genesis 2:3)", pic: "🙌7️⃣✨", audio: "gen2-3" }
    ]
  },
  {
    id: 49, unit: 10, title: "A week of work and rest", heb: "מְלָאכָה וְשַׁבָּת",
    tip: "A short story using only words you know. Read each line and see if you understand it before you look at the English.",
    items: [
      { id: "st10-1", img: "img/melakhah.webp", kind: "sentence", h: "בַּבֹּקֶר הָאִישׁ עָשָׂה מְלָאכָה", t: "baboker ha'ish asah melakhah", en: "In the morning the man did work.", pic: "🌅🧔🔨", audio: "st10-1" },
      { id: "st10-2", img: "img/st10-2.webp", kind: "sentence", h: "הָאָב אָמַר לַיְלָדִים: הִנֵּה לֶחֶם", t: "ha'av amar layeladim: hineh lechem", en: "The father said to the children, “Look, here is bread.”", pic: "👨🍞👦👧", audio: "st10-2" },
      { id: "st10-3", img: "img/akhal.webp", kind: "sentence", h: "הַיֶּלֶד אָכַל פְּרִי", t: "hayeled akhal peri", en: "The boy ate fruit.", pic: "👦🍎", audio: "st10-3" },
      { id: "st10-4", img: "img/lechem.webp", kind: "sentence", h: "הַלֶּחֶם טוֹב מְאֹד", t: "halechem tov me'od", en: "The bread is very good.", pic: "🍞👍", audio: "st10-4" },
      { id: "st10-5", img: "img/shavat.webp", kind: "sentence", h: "בַּיּוֹם הַשְּׁבִיעִי הָאִישׁ לֹא עָשָׂה מְלָאכָה", t: "bayom hashevi'i ha'ish lo asah melakhah", en: "On the seventh day the man did not do work.", pic: "7️⃣🧔🚫🔨", audio: "st10-5" },
      { id: "st10-6", img: "img/bayit.webp", kind: "sentence", h: "הוּא יָשַׁב בַּבַּיִת", t: "hu yashav babayit", en: "He sat in the house.", pic: "🧔🏠", audio: "st10-6" },
      { id: "st10-7", img: "img/gen2-3.webp", kind: "sentence", h: "כִּי בוֹ שָׁבַת אֱלֹהִים", t: "ki vo shavat elohim", en: "Because on it God rested.", pic: "✨😌", audio: "st10-7" }
    ]
  },
  {
    id: 50, unit: 10, title: "Read it yourself", heb: "טוֹב מְאֹד",
    tip: "Genesis 1:29–2:3 finishes the story of creation: food for every living thing, a world that is very good, and the seventh day of rest. Read each verse on your own first. Tap a word if you get stuck, then check yourself with Show meaning.",
    reading: "gen1-29-2-3",
    items: []
  }
];

window.DAVAR_UNITS = [
  { id: 1, title: "Things you can point at" },
  { id: 2, title: "Who and where" },
  { id: 3, title: "Things happen" },
  { id: 4, title: "Reading Genesis 1" },
  { id: 5, title: "The expanse and the seas" },
  { id: 6, title: "Plants" },
  { id: 7, title: "Lights" },
  { id: 8, title: "Living creatures" },
  { id: 9, title: "Humankind" },
  { id: 10, title: "Very good, and rest" }
];

window.DAVAR_LETTERS = [
  ["א","Aleph","silent"],["ב","Bet","b / v"],["ג","Gimel","g"],["ד","Dalet","d"],["ה","He","h"],
  ["ו","Vav","v"],["ז","Zayin","z"],["ח","Chet","ch"],["ט","Tet","t"],["י","Yod","y"],
  ["כ","Kaf","k / kh"],["ל","Lamed","l"],["מ","Mem","m"],["נ","Nun","n"],["ס","Samekh","s"],
  ["ע","Ayin","silent"],["פ","Pe","p / f"],["צ","Tsade","ts"],["ק","Qof","q"],["ר","Resh","r"],
  ["ש","Shin / Sin","sh / s"],["ת","Tav","t"],
  ["ך","Final Kaf","kh (end of word)"],["ם","Final Mem","m (end of word)"],["ן","Final Nun","n (end of word)"],
  ["ף","Final Pe","f (end of word)"],["ץ","Final Tsade","ts (end of word)"]
];

// Each reading lesson (reading: "<passage id>") walks one passage; the Read tab lists every passage
// whose lesson the learner has reached. "reads" is what the whole course reaches, used in the welcome,
// About, and course-complete text: update it when a unit adds verses.
window.DAVAR_COURSE = { reads: "Genesis 1:1–2:3" };
window.DAVAR_PASSAGES = [
  { id: "gen1-1-5", ref: "Genesis 1:1–5", title: "Verses 1–5", lesson: 20, heb: "בְּרֵאשִׁית בָּרָא אֱלֹהִים",
    done: "You just read the first five verses of the Bible in Hebrew. Come back to them in the Read tab any time." },
  { id: "gen1-6-10", ref: "Genesis 1:6–10", title: "Verses 6–10", lesson: 25, heb: "וַיְהִי־כֵן",
    done: "You just read the second day of creation, and the seas and dry land of the third, in Hebrew. Come back to them in the Read tab any time." },
  { id: "gen1-11-13", ref: "Genesis 1:11–13", title: "Verses 11–13", lesson: 30, heb: "עֵץ פְּרִי עֹשֶׂה פְּרִי",
    done: "You just read the third day of creation in Hebrew. Come back to it in the Read tab any time." },
  { id: "gen1-14-19", ref: "Genesis 1:14–19", title: "Verses 14–19", lesson: 35, heb: "הַמָּאוֹר הַגָּדֹל",
    done: "You just read the fourth day of creation in Hebrew. Come back to it in the Read tab any time." },
  { id: "gen1-20-23", ref: "Genesis 1:20–23", title: "Verses 20–23", lesson: 40, heb: "נֶפֶשׁ חַיָּה",
    done: "You just read the fifth day of creation in Hebrew. Come back to it in the Read tab any time." },
  { id: "gen1-24-28", ref: "Genesis 1:24–28", title: "Verses 24–28", lesson: 45, heb: "בְּצֶלֶם אֱלֹהִים",
    done: "You just read how God made people in his image, in Hebrew. Come back to it in the Read tab any time." },
  { id: "gen1-29-2-3", ref: "Genesis 1:29–2:3", title: "1:29–2:3", lesson: 50, heb: "טוֹב מְאֹד",
    done: "You just read the end of the creation story, Genesis 1:1 to 2:3, in Hebrew. Every day of the week is waiting for you in the Read tab." }
];

window.DAVAR_READINGS = [
  { id: "gen1-1", passage: "gen1-1-5", ref: "Genesis 1:1", audio: "gen1-1", en: "In the beginning, God created the heavens and the earth.", words: [
    { h: "בְּרֵאשִׁית", en: "In the beginning", n: "בְּ (in) + רֵאשִׁית (beginning)", audio: "w-bereshit" },
    { h: "בָּרָא", en: "he created", n: "Verb, completed action", audio: "w-bara" },
    { h: "אֱלֹהִים", en: "God", n: "Plural form, used with a singular verb", audio: "w-elohim" },
    { h: "אֵת", en: "(object marker)", n: "Marks the definite direct object; not translated", audio: "w-et" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "הַ (the) + שָׁמַיִם (heavens)", audio: "w-hashamayim" },
    { h: "וְאֵת", en: "and (object marker)", n: "וְ (and) + אֵת", audio: "w-veet" },
    { h: "הָאָרֶץ", en: "the earth", n: "הָ (the) + אֶרֶץ (earth)", audio: "w-haarets" }
  ]},
  { id: "gen1-2", passage: "gen1-1-5", ref: "Genesis 1:2", audio: "gen1-2", en: "The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.", words: [
    { h: "וְהָאָרֶץ", en: "And the earth", n: "וְ (and) + הָ (the) + אֶרֶץ (earth)", audio: "w-vehaarets" },
    { h: "הָיְתָה", en: "was", n: "הָיָה (was) in its feminine form, because אֶרֶץ is feminine", audio: "hayetah" },
    { h: "תֹהוּ", en: "without form", n: "Empty, shapeless", audio: "w-tohu" },
    { h: "וָבֹהוּ", en: "and void", n: "וָ (and) + בֹהוּ (empty). תֹהוּ וָבֹהוּ is a rhyming pair", audio: "w-vavohu" },
    { h: "וְחֹשֶׁךְ", en: "and darkness", n: "וְ (and) + חֹשֶׁךְ (darkness)", audio: "w-vechoshekh" },
    { h: "עַל־פְּנֵי", en: "over the face of", n: "עַל (on, over) + פְּנֵי (face of). The little line joins the two words", audio: "w-al-penei" },
    { h: "תְהוֹם", en: "the deep", n: "The deep waters", audio: "w-tehom" },
    { h: "וְרוּחַ", en: "and the Spirit", n: "וְ (and) + רוּחַ (spirit, wind, breath)", audio: "w-veruach" },
    { h: "אֱלֹהִים", en: "of God", n: "After רוּחַ it means “of God”: רוּחַ אֱלֹהִים, the Spirit of God", audio: "w-elohim" },
    { h: "מְרַחֶפֶת", en: "was hovering", n: "Feminine, to match רוּחַ", audio: "merachefet" },
    { h: "עַל־פְּנֵי", en: "over the face of", n: "Same as earlier in the verse", audio: "w-al-penei" },
    { h: "הַמָּיִם", en: "the waters", n: "הַ (the) + מַיִם (water)", audio: "w-hamayim" }
  ]},
  { id: "gen1-3", passage: "gen1-1-5", ref: "Genesis 1:3", audio: "gen1-3", en: "And God said, “Let there be light,” and there was light.", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "The storytelling form of אָמַר (he said)", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "The one doing the saying", audio: "w-elohim" },
    { h: "יְהִי", en: "Let there be", n: "A wish or command form of הָיָה (to be)", audio: "yehi" },
    { h: "אוֹר", en: "light", n: "", audio: "or" },
    { h: "וַיְהִי־אוֹר", en: "and there was light", n: "וַיְהִי (and there was) + אוֹר (light)", audio: "w-vayehi-or" }
  ]},
  { id: "gen1-4", passage: "gen1-1-5", ref: "Genesis 1:4", audio: "gen1-4", en: "And God saw that the light was good. And God separated the light from the darkness.", words: [
    { h: "וַיַּרְא", en: "And he saw", n: "The storytelling form of רָאָה (he saw)", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־הָאוֹר", en: "the light", n: "אֶת (object marker) + הָ (the) + אוֹר (light)", audio: "w-et-haor" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "כִּי (that) + טוֹב (good)", audio: "w-ki-tov" },
    { h: "וַיַּבְדֵּל", en: "and he separated", n: "The storytelling form of “to separate”", audio: "vayavdel" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "בֵּין", en: "between", n: "", audio: "bein" },
    { h: "הָאוֹר", en: "the light", n: "הָ (the) + אוֹר (light)", audio: "w-haor" },
    { h: "וּבֵין", en: "and between", n: "וּ (and) + בֵּין (between). וְ becomes וּ before בּ", audio: "w-uvein" },
    { h: "הַחֹשֶׁךְ", en: "the darkness", n: "הַ (the) + חֹשֶׁךְ (darkness)", audio: "w-hachoshekh" }
  ]},
  { id: "gen1-5", passage: "gen1-1-5", ref: "Genesis 1:5", audio: "gen1-5", en: "God called the light Day, and the darkness he called Night. And there was evening and there was morning, the first day.", words: [
    { h: "וַיִּקְרָא", en: "And he called", n: "The storytelling form of קָרָא (he called)", audio: "vayikra" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "לָאוֹר", en: "the light", n: "לָ (to) + אוֹר (light): he called “to the light”", audio: "w-laor" },
    { h: "יוֹם", en: "Day", n: "", audio: "yom" },
    { h: "וְלַחֹשֶׁךְ", en: "and the darkness", n: "וְ (and) + לַ (to the) + חֹשֶׁךְ (darkness)", audio: "w-velachoshekh" },
    { h: "קָרָא", en: "he called", n: "The plain form of the verb, after its object", audio: "qara" },
    { h: "לָיְלָה", en: "Night", n: "לַיְלָה, with a longer first vowel at the end of a phrase", audio: "w-laylah" },
    { h: "וַיְהִי־עֶרֶב", en: "and there was evening", n: "וַיְהִי (and there was) + עֶרֶב (evening)", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "וַיְהִי (and there was) + בֹקֶר (morning)", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "אֶחָד", en: "one", n: "“Day one,” the first day", audio: "echad" }
  ]},
  { id: "gen1-6", passage: "gen1-6-10", ref: "Genesis 1:6", audio: "gen1-6", en: "And God said, “Let there be an expanse in the midst of the waters, and let it separate the waters from the waters.”", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "יְהִי", en: "Let there be", n: "", audio: "yehi" },
    { h: "רָקִיעַ", en: "an expanse", n: "The dome of the sky", audio: "rakia" },
    { h: "בְּתוֹךְ", en: "in the midst of", n: "בְּ (in) + תּוֹךְ (middle)", audio: "betokh" },
    { h: "הַמָּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "וִיהִי", en: "and let it be", n: "וְ (and) + יְהִי; the two sounds blend into וִי", audio: "vihi" },
    { h: "מַבְדִּיל", en: "separating", n: "The “doing” form of “to separate”", audio: "mavdil" },
    { h: "בֵּין", en: "between", n: "", audio: "bein" },
    { h: "מַיִם", en: "water", n: "", audio: "mayim" },
    { h: "לָמָיִם", en: "and water", n: "לָ (to) + מַיִם: בֵּין X לְ Y is “between X and Y”", audio: "w-lamayim" }
  ]},
  { id: "gen1-7", passage: "gen1-6-10", ref: "Genesis 1:7", audio: "gen1-7", en: "And God made the expanse and separated the waters that were under the expanse from the waters that were above the expanse. And it was so.", words: [
    { h: "וַיַּעַשׂ", en: "And he made", n: "The storytelling form of עָשָׂה (he made)", audio: "vayaas" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־הָרָקִיעַ", en: "the expanse", n: "אֶת (object marker) + הָ (the) + רָקִיעַ", audio: "w-et-harakia" },
    { h: "וַיַּבְדֵּל", en: "and he separated", n: "", audio: "vayavdel" },
    { h: "בֵּין", en: "between", n: "", audio: "bein" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "אֲשֶׁר", en: "which", n: "", audio: "asher" },
    { h: "מִתַּחַת", en: "were under", n: "מִ (from) + תַּחַת (under)", audio: "mitachat" },
    { h: "לָרָקִיעַ", en: "the expanse", n: "לָ (to the) + רָקִיעַ", audio: "w-larakia" },
    { h: "וּבֵין", en: "and between", n: "", audio: "w-uvein" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "אֲשֶׁר", en: "which", n: "", audio: "asher" },
    { h: "מֵעַל", en: "were above", n: "מֵ (from) + עַל (on)", audio: "meal" },
    { h: "לָרָקִיעַ", en: "the expanse", n: "", audio: "w-larakia" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "וַיְהִי (and it was) + כֵן (so)", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-8", passage: "gen1-6-10", ref: "Genesis 1:8", audio: "gen1-8", en: "And God called the expanse Heaven. And there was evening and there was morning, the second day.", words: [
    { h: "וַיִּקְרָא", en: "And he called", n: "", audio: "vayikra" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "לָרָקִיעַ", en: "the expanse", n: "לָ (to the) + רָקִיעַ: he called “to the expanse”", audio: "w-larakia" },
    { h: "שָׁמָיִם", en: "Heaven", n: "שָׁמַיִם, with a longer vowel at the end of a phrase", audio: "w-shamayim-p" },
    { h: "וַיְהִי־עֶרֶב", en: "and there was evening", n: "", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "שֵׁנִי", en: "second", n: "", audio: "sheni" }
  ]},
  { id: "gen1-9", passage: "gen1-6-10", ref: "Genesis 1:9", audio: "gen1-9", en: "And God said, “Let the waters under the heavens be gathered together into one place, and let the dry land appear.” And it was so.", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "יִקָּווּ", en: "Let be gathered", n: "A wish form: “let them be gathered”", audio: "yikavu" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "מִתַּחַת", en: "under", n: "", audio: "mitachat" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "אֶל־מָקוֹם", en: "into a place", n: "אֶל (to) + מָקוֹם (place)", audio: "w-el-makom" },
    { h: "אֶחָד", en: "one", n: "", audio: "echad" },
    { h: "וְתֵרָאֶה", en: "and let appear", n: "וְ (and) + a wish form of רָאָה (see): “let it be seen”", audio: "w-veteraeh" },
    { h: "הַיַּבָּשָׁה", en: "the dry land", n: "הַ (the) + יַבָּשָׁה", audio: "w-hayabashah" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-10", passage: "gen1-6-10", ref: "Genesis 1:10", audio: "gen1-10", en: "God called the dry land Earth, and the waters that were gathered together he called Seas. And God saw that it was good.", words: [
    { h: "וַיִּקְרָא", en: "And he called", n: "", audio: "vayikra" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "לַיַּבָּשָׁה", en: "the dry land", n: "לַ (to the) + יַבָּשָׁה", audio: "w-layabashah" },
    { h: "אֶרֶץ", en: "Earth", n: "", audio: "erets" },
    { h: "וּלְמִקְוֵה", en: "and the gathering of", n: "וּ (and) + לְ (to) + מִקְוֵה (gathering of)", audio: "w-ulemikveh" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "קָרָא", en: "he called", n: "", audio: "qara" },
    { h: "יַמִּים", en: "Seas", n: "", audio: "yamim" },
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "", audio: "w-ki-tov" }
  ]},
  { id: "gen1-11", passage: "gen1-11-13", ref: "Genesis 1:11", audio: "gen1-11", en: "And God said, “Let the earth sprout vegetation, plants yielding seed, and fruit trees bearing fruit in which is their seed, each according to its kind, on the earth.” And it was so.", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "תַּדְשֵׁא", en: "Let sprout", n: "A wish form; תּ because אֶרֶץ is feminine", audio: "tadshe" },
    { h: "הָאָרֶץ", en: "the earth", n: "", audio: "w-haarets" },
    { h: "דֶּשֶׁא", en: "vegetation", n: "Grass, green plants", audio: "deshe" },
    { h: "עֵשֶׂב", en: "plants", n: "", audio: "esev" },
    { h: "מַזְרִיעַ", en: "yielding", n: "“Seeding,” making seed", audio: "mazria" },
    { h: "זֶרַע", en: "seed", n: "", audio: "zera" },
    { h: "עֵץ", en: "tree", n: "", audio: "ets" },
    { h: "פְּרִי", en: "of fruit", n: "עֵץ פְּרִי: a fruit tree", audio: "peri" },
    { h: "עֹשֶׂה", en: "making", n: "The “doing” form of עָשָׂה", audio: "oseh" },
    { h: "פְּרִי", en: "fruit", n: "", audio: "peri" },
    { h: "לְמִינוֹ", en: "after its kind", n: "לְ (to) + מִין (kind) + ־וֹ (its)", audio: "lemino" },
    { h: "אֲשֶׁר", en: "which", n: "", audio: "asher" },
    { h: "זַרְעוֹ־בוֹ", en: "its seed is in it", n: "זַרְעוֹ (its seed) + בוֹ (in it)", audio: "w-zaro-vo" },
    { h: "עַל־הָאָרֶץ", en: "on the earth", n: "", audio: "w-al-haarets" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-12", passage: "gen1-11-13", ref: "Genesis 1:12", audio: "gen1-12", en: "The earth brought forth vegetation, plants yielding seed according to their own kinds, and trees bearing fruit in which is their seed, each according to its kind. And God saw that it was good.", words: [
    { h: "וַתּוֹצֵא", en: "And brought forth", n: "The storytelling form of “to bring out,” feminine for אֶרֶץ", audio: "vatotse" },
    { h: "הָאָרֶץ", en: "the earth", n: "", audio: "w-haarets" },
    { h: "דֶּשֶׁא", en: "vegetation", n: "", audio: "deshe" },
    { h: "עֵשֶׂב", en: "plants", n: "", audio: "esev" },
    { h: "מַזְרִיעַ", en: "yielding", n: "", audio: "mazria" },
    { h: "זֶרַע", en: "seed", n: "", audio: "zera" },
    { h: "לְמִינֵהוּ", en: "after its kind", n: "A longer way to write לְמִינוֹ", audio: "w-lemineihu" },
    { h: "וְעֵץ", en: "and trees", n: "וְ (and) + עֵץ", audio: "w-veets" },
    { h: "עֹשֶׂה־פְּרִי", en: "bearing fruit", n: "עֹשֶׂה (making) + פְּרִי (fruit)", audio: "w-oseh-peri" },
    { h: "אֲשֶׁר", en: "which", n: "", audio: "asher" },
    { h: "זַרְעוֹ־בוֹ", en: "its seed is in it", n: "", audio: "w-zaro-vo" },
    { h: "לְמִינֵהוּ", en: "after its kind", n: "", audio: "w-lemineihu" },
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "", audio: "w-ki-tov" }
  ]},
  { id: "gen1-13", passage: "gen1-11-13", ref: "Genesis 1:13", audio: "gen1-13", en: "And there was evening and there was morning, the third day.", words: [
    { h: "וַיְהִי־עֶרֶב", en: "And there was evening", n: "", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "שְׁלִישִׁי", en: "third", n: "", audio: "shelishi" }
  ]},
  { id: "gen1-14", passage: "gen1-14-19", ref: "Genesis 1:14", audio: "gen1-14", en: "And God said, “Let there be lights in the expanse of the heavens to separate the day from the night. And let them be for signs and for seasons, and for days and years,", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "יְהִי", en: "let there be", n: "", audio: "yehi" },
    { h: "מְאֹרֹת", en: "lights", n: "Plural of מָאוֹר", audio: "meorot" },
    { h: "בִּרְקִיעַ", en: "in the expanse of", n: "בְּ (in) + רְקִיעַ", audio: "w-birkia" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "לְהַבְדִּיל", en: "to separate", n: "לְ + verb: “to …”", audio: "lehavdil" },
    { h: "בֵּין", en: "between", n: "", audio: "bein" },
    { h: "הַיּוֹם", en: "the day", n: "", audio: "w-hayom" },
    { h: "וּבֵין", en: "and between", n: "", audio: "w-uvein" },
    { h: "הַלָּיְלָה", en: "the night", n: "", audio: "w-halaylah" },
    { h: "וְהָיוּ", en: "and let them be", n: "וְ + הָיוּ (they were); with וְ it looks ahead", audio: "vehayu" },
    { h: "לְאֹתֹת", en: "for signs", n: "לְ (for) + אֹתֹת, plural of אוֹת", audio: "w-leotot" },
    { h: "וּלְמוֹעֲדִים", en: "and for seasons", n: "וּ (and) + לְ (for) + מוֹעֲדִים", audio: "w-ulemoadim" },
    { h: "וּלְיָמִים", en: "and for days", n: "וּ + לְ + יָמִים (days)", audio: "w-uleyamim" },
    { h: "וְשָׁנִים", en: "and years", n: "", audio: "w-veshanim" }
  ]},
  { id: "gen1-15", passage: "gen1-14-19", ref: "Genesis 1:15", audio: "gen1-15", en: "and let them be lights in the expanse of the heavens to give light upon the earth.” And it was so.", words: [
    { h: "וְהָיוּ", en: "and let them be", n: "", audio: "vehayu" },
    { h: "לִמְאוֹרֹת", en: "for lights", n: "לְ (for) + מְאוֹרֹת", audio: "w-limeorot" },
    { h: "בִּרְקִיעַ", en: "in the expanse of", n: "", audio: "w-birkia" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "לְהָאִיר", en: "to give light", n: "", audio: "lehair" },
    { h: "עַל־הָאָרֶץ", en: "upon the earth", n: "", audio: "w-al-haarets" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-16", passage: "gen1-14-19", ref: "Genesis 1:16", audio: "gen1-16", en: "And God made the two great lights—the greater light to rule the day and the lesser light to rule the night—and the stars.", words: [
    { h: "וַיַּעַשׂ", en: "And he made", n: "", audio: "vayaas" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־שְׁנֵי", en: "the two of", n: "אֶת (object marker) + שְׁנֵי (two of)", audio: "w-et-shnei" },
    { h: "הַמְּאֹרֹת", en: "the lights", n: "", audio: "w-hameorot" },
    { h: "הַגְּדֹלִים", en: "the great", n: "Plural of גָּדוֹל, with הַ to match", audio: "w-hagedolim" },
    { h: "אֶת־הַמָּאוֹר", en: "the light", n: "", audio: "w-et-hamaor" },
    { h: "הַגָּדֹל", en: "the greater", n: "“The light, the great one”", audio: "w-hagadol" },
    { h: "לְמֶמְשֶׁלֶת", en: "to rule", n: "לְ + מֶמְשֶׁלֶת (rule of)", audio: "w-lememshelet" },
    { h: "הַיּוֹם", en: "the day", n: "", audio: "w-hayom" },
    { h: "וְאֶת־הַמָּאוֹר", en: "and the light", n: "", audio: "w-veet-hamaor" },
    { h: "הַקָּטֹן", en: "the lesser", n: "הַ + קָטֹן (small)", audio: "w-hakaton" },
    { h: "לְמֶמְשֶׁלֶת", en: "to rule", n: "", audio: "w-lememshelet" },
    { h: "הַלַּיְלָה", en: "the night", n: "", audio: "w-halaylah" },
    { h: "וְאֵת", en: "and", n: "וְ (and) + אֵת (object marker)", audio: "w-veet" },
    { h: "הַכּוֹכָבִים", en: "the stars", n: "", audio: "w-hakochavim" }
  ]},
  { id: "gen1-17", passage: "gen1-14-19", ref: "Genesis 1:17", audio: "gen1-17", en: "And God set them in the expanse of the heavens to give light on the earth,", words: [
    { h: "וַיִּתֵּן", en: "And he set", n: "", audio: "vayiten" },
    { h: "אֹתָם", en: "them", n: "אֵת (object marker) + ־ָם (them)", audio: "otam" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "בִּרְקִיעַ", en: "in the expanse of", n: "", audio: "w-birkia" },
    { h: "הַשָּׁמָיִם", en: "the heavens", n: "A longer vowel at the end of a phrase", audio: "w-hashamayim-p" },
    { h: "לְהָאִיר", en: "to give light", n: "", audio: "lehair" },
    { h: "עַל־הָאָרֶץ", en: "on the earth", n: "", audio: "w-al-haarets" }
  ]},
  { id: "gen1-18", passage: "gen1-14-19", ref: "Genesis 1:18", audio: "gen1-18", en: "to rule over the day and over the night, and to separate the light from the darkness. And God saw that it was good.", words: [
    { h: "וְלִמְשֹׁל", en: "and to rule", n: "וְ (and) + לִמְשֹׁל", audio: "w-velimshol" },
    { h: "בַּיּוֹם", en: "over the day", n: "בַּ (in, over the) + יוֹם", audio: "w-bayom" },
    { h: "וּבַלַּיְלָה", en: "and over the night", n: "וּ + בַּ + לַיְלָה", audio: "w-uvalaylah" },
    { h: "וּלֲהַבְדִּיל", en: "and to separate", n: "וּ + לְ + הַבְדִּיל. The Leningrad Codex writes a short ‘a’ (ֲ) under ל here; many other manuscripts have the usual ְ", audio: "w-ulehavdil" },
    { h: "בֵּין", en: "between", n: "", audio: "bein" },
    { h: "הָאוֹר", en: "the light", n: "", audio: "w-haor" },
    { h: "וּבֵין", en: "and between", n: "", audio: "w-uvein" },
    { h: "הַחֹשֶׁךְ", en: "the darkness", n: "", audio: "w-hachoshekh" },
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "", audio: "w-ki-tov" }
  ]},
  { id: "gen1-19", passage: "gen1-14-19", ref: "Genesis 1:19", audio: "gen1-19", en: "And there was evening and there was morning, the fourth day.", words: [
    { h: "וַיְהִי־עֶרֶב", en: "And there was evening", n: "", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "רְבִיעִי", en: "fourth", n: "", audio: "revii" }
  ]},
  { id: "gen1-20", passage: "gen1-20-23", ref: "Genesis 1:20", audio: "gen1-20", en: "And God said, “Let the waters swarm with swarms of living creatures, and let birds fly above the earth across the expanse of the heavens.”", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "יִשְׁרְצוּ", en: "let swarm", n: "A wish form, “let them swarm”", audio: "yishretsu" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "שֶׁרֶץ", en: "with swarms", n: "Same root as יִשְׁרְצוּ", audio: "sherets" },
    { h: "נֶפֶשׁ", en: "of creatures", n: "", audio: "nefesh" },
    { h: "חַיָּה", en: "living", n: "נֶפֶשׁ חַיָּה: a living creature", audio: "chayah" },
    { h: "וְעוֹף", en: "and birds", n: "וְ (and) + עוֹף", audio: "w-veof" },
    { h: "יְעוֹפֵף", en: "let fly", n: "Same root as עוֹף", audio: "yeofef" },
    { h: "עַל־הָאָרֶץ", en: "above the earth", n: "", audio: "w-al-haarets" },
    { h: "עַל־פְּנֵי", en: "across the face of", n: "", audio: "w-al-penei" },
    { h: "רְקִיעַ", en: "the expanse of", n: "רָקִיעַ with a shorter first vowel: “expanse of”", audio: "w-rekia" },
    { h: "הַשָּׁמָיִם", en: "the heavens", n: "", audio: "w-hashamayim-p" }
  ]},
  { id: "gen1-21", passage: "gen1-20-23", ref: "Genesis 1:21", audio: "gen1-21", en: "So God created the great sea creatures and every living creature that moves, with which the waters swarm, according to their kinds, and every winged bird according to its kind. And God saw that it was good.", words: [
    { h: "וַיִּבְרָא", en: "And he created", n: "The storytelling form of בָּרָא", audio: "vayivra" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־הַתַּנִּינִם", en: "the sea creatures", n: "", audio: "w-et-hatanninim" },
    { h: "הַגְּדֹלִים", en: "the great", n: "", audio: "w-hagedolim" },
    { h: "וְאֵת", en: "and", n: "", audio: "w-veet" },
    { h: "כָּל־נֶפֶשׁ", en: "every creature", n: "כָּל (every) + נֶפֶשׁ", audio: "w-kol-nefesh" },
    { h: "הַחַיָּה", en: "living", n: "", audio: "w-hachayah" },
    { h: "הָרֹמֶשֶׂת", en: "that moves", n: "הָ (the) + רֹמֶשֶׂת (moving)", audio: "w-haromeset" },
    { h: "אֲשֶׁר", en: "which", n: "", audio: "asher" },
    { h: "שָׁרְצוּ", en: "swarmed", n: "“They swarmed”", audio: "w-shartsu" },
    { h: "הַמַּיִם", en: "the waters", n: "", audio: "w-hamayim" },
    { h: "לְמִינֵהֶם", en: "after their kinds", n: "לְ + מִין + ־הֶם (their)", audio: "w-leminehem" },
    { h: "וְאֵת", en: "and", n: "", audio: "w-veet" },
    { h: "כָּל־עוֹף", en: "every bird", n: "", audio: "w-kol-of" },
    { h: "כָּנָף", en: "of wing", n: "עוֹף כָּנָף: a winged bird", audio: "kanaf" },
    { h: "לְמִינֵהוּ", en: "after its kind", n: "", audio: "w-lemineihu" },
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "", audio: "w-ki-tov" }
  ]},
  { id: "gen1-22", passage: "gen1-20-23", ref: "Genesis 1:22", audio: "gen1-22", en: "And God blessed them, saying, “Be fruitful and multiply and fill the waters in the seas, and let birds multiply on the earth.”", words: [
    { h: "וַיְבָרֶךְ", en: "And he blessed", n: "", audio: "vayvarekh" },
    { h: "אֹתָם", en: "them", n: "", audio: "otam" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "לֵאמֹר", en: "saying", n: "", audio: "lemor" },
    { h: "פְּרוּ", en: "Be fruitful", n: "A command to more than one", audio: "peru" },
    { h: "וּרְבוּ", en: "and multiply", n: "", audio: "urevu" },
    { h: "וּמִלְאוּ", en: "and fill", n: "", audio: "umilu" },
    { h: "אֶת־הַמַּיִם", en: "the waters", n: "", audio: "w-et-hamayim" },
    { h: "בַּיַּמִּים", en: "in the seas", n: "בַּ (in the) + יַמִּים", audio: "w-bayamim" },
    { h: "וְהָעוֹף", en: "and the birds", n: "", audio: "w-vehaof" },
    { h: "יִרֶב", en: "let multiply", n: "Same root as וּרְבוּ", audio: "yirev" },
    { h: "בָּאָרֶץ", en: "on the earth", n: "בָּ (in the) + אֶרֶץ", audio: "w-baarets" }
  ]},
  { id: "gen1-23", passage: "gen1-20-23", ref: "Genesis 1:23", audio: "gen1-23", en: "And there was evening and there was morning, the fifth day.", words: [
    { h: "וַיְהִי־עֶרֶב", en: "And there was evening", n: "", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "חֲמִישִׁי", en: "fifth", n: "", audio: "chamishi" }
  ]},
  { id: "gen1-24", passage: "gen1-24-28", ref: "Genesis 1:24", audio: "gen1-24", en: "And God said, “Let the earth bring forth living creatures according to their kinds—livestock and creeping things and beasts of the earth according to their kinds.” And it was so.", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "תּוֹצֵא", en: "let bring forth", n: "A wish form; תּ because אֶרֶץ is feminine", audio: "totse" },
    { h: "הָאָרֶץ", en: "the earth", n: "", audio: "w-haarets" },
    { h: "נֶפֶשׁ", en: "creatures", n: "", audio: "nefesh" },
    { h: "חַיָּה", en: "living", n: "", audio: "chayah" },
    { h: "לְמִינָהּ", en: "after their kind", n: "לְ + מִין + ־ָהּ (her, its)", audio: "leminah" },
    { h: "בְּהֵמָה", en: "livestock", n: "", audio: "behemah" },
    { h: "וָרֶמֶשׂ", en: "and creeping things", n: "וָ (and) + רֶמֶשׂ", audio: "w-varemes" },
    { h: "וְחַיְתוֹ־אֶרֶץ", en: "and beasts of the earth", n: "An old poetic form of חַיַּת אֶרֶץ", audio: "w-vechayto-erets" },
    { h: "לְמִינָהּ", en: "after their kind", n: "", audio: "leminah" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-25", passage: "gen1-24-28", ref: "Genesis 1:25", audio: "gen1-25", en: "And God made the beasts of the earth according to their kinds and the livestock according to their kinds, and everything that creeps on the ground according to its kind. And God saw that it was good.", words: [
    { h: "וַיַּעַשׂ", en: "And he made", n: "", audio: "vayaas" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־חַיַּת", en: "the beasts of", n: "", audio: "w-et-chayat" },
    { h: "הָאָרֶץ", en: "the earth", n: "", audio: "w-haarets" },
    { h: "לְמִינָהּ", en: "after their kind", n: "", audio: "leminah" },
    { h: "וְאֶת־הַבְּהֵמָה", en: "and the livestock", n: "", audio: "w-veet-habehemah" },
    { h: "לְמִינָהּ", en: "after their kind", n: "", audio: "leminah" },
    { h: "וְאֵת", en: "and", n: "", audio: "w-veet" },
    { h: "כָּל־רֶמֶשׂ", en: "every creeping thing of", n: "", audio: "w-kol-remes" },
    { h: "הָאֲדָמָה", en: "the ground", n: "", audio: "w-haadamah" },
    { h: "לְמִינֵהוּ", en: "after its kind", n: "", audio: "w-lemineihu" },
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "כִּי־טוֹב", en: "that it was good", n: "", audio: "w-ki-tov" }
  ]},
  { id: "gen1-26", passage: "gen1-24-28", ref: "Genesis 1:26", audio: "gen1-26", en: "Then God said, “Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth and over every creeping thing that creeps on the earth.”", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "נַעֲשֶׂה", en: "Let us make", n: "נ at the front means “we”", audio: "naaseh" },
    { h: "אָדָם", en: "man", n: "Humankind", audio: "adam" },
    { h: "בְּצַלְמֵנוּ", en: "in our image", n: "בְּ (in) + צֶלֶם + ־נוּ (our)", audio: "betsalmenu" },
    { h: "כִּדְמוּתֵנוּ", en: "after our likeness", n: "כְּ (like) + דְּמוּת + ־נוּ", audio: "kidmutenu" },
    { h: "וְיִרְדּוּ", en: "and let them rule", n: "", audio: "veyirdu" },
    { h: "בִדְגַת", en: "over the fish of", n: "בְּ + דָּגָה (fish)", audio: "w-vidgat" },
    { h: "הַיָּם", en: "the sea", n: "", audio: "w-hayam" },
    { h: "וּבְעוֹף", en: "and over the birds of", n: "", audio: "w-uveof" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "וּבַבְּהֵמָה", en: "and over the livestock", n: "", audio: "w-uvabehemah" },
    { h: "וּבְכָל־הָאָרֶץ", en: "and over all the earth", n: "", audio: "w-uvekhol-haarets" },
    { h: "וּבְכָל־הָרֶמֶשׂ", en: "and over every creeping thing", n: "", audio: "w-uvekhol-haremes" },
    { h: "הָרֹמֵשׂ", en: "that creeps", n: "Same root as רֶמֶשׂ", audio: "w-haromes" },
    { h: "עַל־הָאָרֶץ", en: "on the earth", n: "", audio: "w-al-haarets" }
  ]},
  { id: "gen1-27", passage: "gen1-24-28", ref: "Genesis 1:27", audio: "gen1-27", en: "So God created man in his own image, in the image of God he created him; male and female he created them.", words: [
    { h: "וַיִּבְרָא", en: "And he created", n: "", audio: "vayivra" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־הָאָדָם", en: "man", n: "", audio: "w-et-haadam" },
    { h: "בְּצַלְמוֹ", en: "in his image", n: "בְּ + צֶלֶם + ־וֹ (his)", audio: "w-betsalmo" },
    { h: "בְּצֶלֶם", en: "in the image of", n: "", audio: "w-betselem" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "בָּרָא", en: "he created", n: "", audio: "w-bara" },
    { h: "אֹתוֹ", en: "him", n: "", audio: "oto" },
    { h: "זָכָר", en: "male", n: "", audio: "zachar" },
    { h: "וּנְקֵבָה", en: "and female", n: "", audio: "w-unekevah" },
    { h: "בָּרָא", en: "he created", n: "", audio: "w-bara" },
    { h: "אֹתָם", en: "them", n: "", audio: "otam" }
  ]},
  { id: "gen1-28", passage: "gen1-24-28", ref: "Genesis 1:28", audio: "gen1-28", en: "And God blessed them. And God said to them, “Be fruitful and multiply and fill the earth and subdue it, and have dominion over the fish of the sea and over the birds of the heavens and over every living thing that moves on the earth.”", words: [
    { h: "וַיְבָרֶךְ", en: "And he blessed", n: "", audio: "vayvarekh" },
    { h: "אֹתָם", en: "them", n: "", audio: "otam" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "וַיֹּאמֶר", en: "and he said", n: "", audio: "vayomer" },
    { h: "לָהֶם", en: "to them", n: "", audio: "lahem" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "פְּרוּ", en: "Be fruitful", n: "", audio: "peru" },
    { h: "וּרְבוּ", en: "and multiply", n: "", audio: "urevu" },
    { h: "וּמִלְאוּ", en: "and fill", n: "", audio: "umilu" },
    { h: "אֶת־הָאָרֶץ", en: "the earth", n: "", audio: "w-et-haarets" },
    { h: "וְכִבְשֻׁהָ", en: "and subdue it", n: "־הָ (it, her) points back to אֶרֶץ", audio: "vechivshuha" },
    { h: "וּרְדוּ", en: "and rule", n: "", audio: "w-uredu" },
    { h: "בִּדְגַת", en: "over the fish of", n: "", audio: "w-bidgat" },
    { h: "הַיָּם", en: "the sea", n: "", audio: "w-hayam" },
    { h: "וּבְעוֹף", en: "and over the birds of", n: "", audio: "w-uveof" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "וּבְכָל־חַיָּה", en: "and over every living thing", n: "", audio: "w-uvekhol-chayah" },
    { h: "הָרֹמֶשֶׂת", en: "that moves", n: "", audio: "w-haromeset" },
    { h: "עַל־הָאָרֶץ", en: "on the earth", n: "", audio: "w-al-haarets" }
  ]},
  { id: "gen1-29", passage: "gen1-29-2-3", ref: "Genesis 1:29", audio: "gen1-29", en: "And God said, “Behold, I have given you every plant yielding seed that is on the face of all the earth, and every tree with seed in its fruit. You shall have them for food.", words: [
    { h: "וַיֹּאמֶר", en: "And he said", n: "", audio: "vayomer" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "הִנֵּה", en: "behold", n: "", audio: "hinneh" },
    { h: "נָתַתִּי", en: "I have given", n: "־תִּי = I", audio: "natati" },
    { h: "לָכֶם", en: "to you", n: "לְ + ־כֶם (you, plural)", audio: "lakhem" },
    { h: "אֶת־כָּל־עֵשֶׂב", en: "every plant", n: "", audio: "w-et-kol-esev" },
    { h: "זֹרֵעַ", en: "yielding", n: "", audio: "zorea" },
    { h: "זֶרַע", en: "seed", n: "", audio: "zera" },
    { h: "אֲשֶׁר", en: "that", n: "", audio: "asher" },
    { h: "עַל־פְּנֵי", en: "on the face of", n: "", audio: "w-al-penei" },
    { h: "כָל־הָאָרֶץ", en: "all the earth", n: "", audio: "w-khol-haarets" },
    { h: "וְאֶת־כָּל־הָעֵץ", en: "and every tree", n: "", audio: "w-veet-kol-haets" },
    { h: "אֲשֶׁר־בּוֹ", en: "that has in it", n: "", audio: "w-asher-bo" },
    { h: "פְרִי־עֵץ", en: "tree fruit", n: "", audio: "w-feri-ets" },
    { h: "זֹרֵעַ", en: "yielding", n: "", audio: "zorea" },
    { h: "זָרַע", en: "seed", n: "זֶרַע at a pause in the verse", audio: "w-zara" },
    { h: "לָכֶם", en: "to you", n: "", audio: "lakhem" },
    { h: "יִהְיֶה", en: "it will be", n: "", audio: "yihyeh" },
    { h: "לְאָכְלָה", en: "for food", n: "לְ + אָכְלָה", audio: "w-leokhlah" }
  ]},
  { id: "gen1-30", passage: "gen1-29-2-3", ref: "Genesis 1:30", audio: "gen1-30", en: "And to every beast of the earth and to every bird of the heavens and to everything that creeps on the earth, everything that has the breath of life, I have given every green plant for food.” And it was so.", words: [
    { h: "וּלְכָל־חַיַּת", en: "and to every beast of", n: "", audio: "w-ulekhol-chayat" },
    { h: "הָאָרֶץ", en: "the earth", n: "", audio: "w-haarets" },
    { h: "וּלְכָל־עוֹף", en: "and to every bird of", n: "", audio: "w-ulekhol-of" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "וּלְכֹל", en: "and to everything", n: "", audio: "w-ulekhol" },
    { h: "רוֹמֵשׂ", en: "that creeps", n: "", audio: "romes" },
    { h: "עַל־הָאָרֶץ", en: "on the earth", n: "", audio: "w-al-haarets" },
    { h: "אֲשֶׁר־בּוֹ", en: "that has in it", n: "", audio: "w-asher-bo" },
    { h: "נֶפֶשׁ", en: "a soul", n: "", audio: "nefesh" },
    { h: "חַיָּה", en: "living", n: "", audio: "chayah" },
    { h: "אֶת־כָּל־יֶרֶק", en: "every green", n: "", audio: "w-et-kol-yerek" },
    { h: "עֵשֶׂב", en: "plant", n: "", audio: "esev" },
    { h: "לְאָכְלָה", en: "for food", n: "", audio: "w-leokhlah" },
    { h: "וַיְהִי־כֵן", en: "and it was so", n: "", audio: "s5-vayehi-khen" }
  ]},
  { id: "gen1-31", passage: "gen1-29-2-3", ref: "Genesis 1:31", audio: "gen1-31", en: "And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.", words: [
    { h: "וַיַּרְא", en: "And he saw", n: "", audio: "vayar" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־כָּל־אֲשֶׁר", en: "everything that", n: "", audio: "w-et-kol-asher" },
    { h: "עָשָׂה", en: "he had made", n: "", audio: "asah" },
    { h: "וְהִנֵּה־טוֹב", en: "and behold, good", n: "", audio: "w-vehinneh-tov" },
    { h: "מְאֹד", en: "very", n: "", audio: "meod" },
    { h: "וַיְהִי־עֶרֶב", en: "And there was evening", n: "", audio: "w-vayehi-erev" },
    { h: "וַיְהִי־בֹקֶר", en: "and there was morning", n: "", audio: "w-vayehi-voker" },
    { h: "יוֹם", en: "day", n: "", audio: "yom" },
    { h: "הַשִּׁשִּׁי", en: "the sixth", n: "", audio: "w-hashishi" }
  ]},
  { id: "gen2-1", passage: "gen1-29-2-3", ref: "Genesis 2:1", audio: "gen2-1", en: "Thus the heavens and the earth were finished, and all the host of them.", words: [
    { h: "וַיְכֻלּוּ", en: "And were finished", n: "", audio: "vaykhulu" },
    { h: "הַשָּׁמַיִם", en: "the heavens", n: "", audio: "w-hashamayim" },
    { h: "וְהָאָרֶץ", en: "and the earth", n: "", audio: "w-vehaarets" },
    { h: "וְכָל־צְבָאָם", en: "and all their host", n: "צָבָא + ־ָם (their)", audio: "w-vekhol-tsevaam" }
  ]},
  { id: "gen2-2", passage: "gen1-29-2-3", ref: "Genesis 2:2", audio: "gen2-2", en: "And on the seventh day God finished his work that he had done, and he rested on the seventh day from all his work that he had done.", words: [
    { h: "וַיְכַל", en: "And finished", n: "", audio: "w-vaykhal" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "בַּיּוֹם", en: "on the day", n: "", audio: "w-bayom" },
    { h: "הַשְּׁבִיעִי", en: "the seventh", n: "", audio: "w-hashevii" },
    { h: "מְלַאכְתּוֹ", en: "his work", n: "מְלָאכָה + ־וֹ (his)", audio: "w-melakhto" },
    { h: "אֲשֶׁר", en: "that", n: "", audio: "asher" },
    { h: "עָשָׂה", en: "he had done", n: "", audio: "asah" },
    { h: "וַיִּשְׁבֹּת", en: "and he rested", n: "", audio: "vayishbot" },
    { h: "בַּיּוֹם", en: "on the day", n: "", audio: "w-bayom" },
    { h: "הַשְּׁבִיעִי", en: "the seventh", n: "", audio: "w-hashevii" },
    { h: "מִכָּל־מְלַאכְתּוֹ", en: "from all his work", n: "מִן (from) + כָּל", audio: "w-mikol-melakhto" },
    { h: "אֲשֶׁר", en: "that", n: "", audio: "asher" },
    { h: "עָשָׂה", en: "he had done", n: "", audio: "asah" }
  ]},
  { id: "gen2-3", passage: "gen1-29-2-3", ref: "Genesis 2:3", audio: "gen2-3", en: "So God blessed the seventh day and made it holy, because on it God rested from all his work that he had done in creation.", words: [
    { h: "וַיְבָרֶךְ", en: "And he blessed", n: "", audio: "vayvarekh" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "אֶת־יוֹם", en: "the day", n: "", audio: "w-et-yom" },
    { h: "הַשְּׁבִיעִי", en: "the seventh", n: "", audio: "w-hashevii" },
    { h: "וַיְקַדֵּשׁ", en: "and he made holy", n: "", audio: "vaykadesh" },
    { h: "אֹתוֹ", en: "it", n: "", audio: "oto" },
    { h: "כִּי", en: "because", n: "", audio: "ki" },
    { h: "בוֹ", en: "on it", n: "בּוֹ, said “vo” after a vowel", audio: "w-vo" },
    { h: "שָׁבַת", en: "he rested", n: "", audio: "shavat" },
    { h: "מִכָּל־מְלַאכְתּוֹ", en: "from all his work", n: "", audio: "w-mikol-melakhto" },
    { h: "אֲשֶׁר־בָּרָא", en: "that ... created", n: "", audio: "w-asher-bara" },
    { h: "אֱלֹהִים", en: "God", n: "", audio: "w-elohim" },
    { h: "לַעֲשׂוֹת", en: "to make", n: "לְ + עֲשׂוֹת, the “to” form of עָשָׂה (he made)", audio: "w-laasot" }
  ]}
];
