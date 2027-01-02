/* The skills library: everything the page blog/claude-skills/ shows. Edit only this file to update it.
   To add a skill: copy one block, give it a new id, and add a line to "log" (newest first).
   id      its address on the page: blog/claude-skills/#<id>. Other posts link to it, so never rename one.
   cat     one of the ids in "cats".
   mine    true = Misha's own.
   file    a download button: Misha's own skills, and the ones with no known author that Misha chose to share (02.01.2027). Packed by  py -X utf8 _tools/skills/build.py  (it writes the size here too).
   files   the same for an entry that holds several skills: one button each, [{ label, file, size }].
   by, license, link   other people's skills: who made it and where to get it. A known author: we link, never re-host.
   link: ""            no known source: the page simply shows no source line, and no author.
   flow    three steps, each [icon, short label]: what goes in, what the skill does, what comes out.
   tools   logos of the tools it works with: ids from LOGOS in _tools/skills/icons.py.
   art     optional small drawing, by its name in art.js.
   After using a new icon or logo run  py -X utf8 _tools/skills/icons.py  and bump ?v= in index.html.
   Dates DD.MM.YYYY. Latin words inside Hebrew text go in <bdi>. */
window.SKILLS = {
  updated: "02.01.2027",

  cats: [
    { id: "mine", icon: "folder-open", name: "הסקילים שלי", note: "כתבתי אותם מתוך פרויקטים אמיתיים. אפשר להוריד, להתקין ולשנות." },
    { id: "video", icon: "clapperboard", name: "פרומפטים לווידאו", note: "סקילים שכותבים הוראות למודלים כמו <bdi>Seedance</bdi>, <bdi>Kling</bdi>, <bdi>Veo</bdi> ו־<bdi>Wan</bdi>." },
    { id: "watch", icon: "eye", name: "לראות סרטונים", note: "<bdi>Claude</bdi> לא צופה בווידאו לבד. שני אלה נותנים לו עיניים." },
    { id: "ads", icon: "megaphone", name: "פרסום ושיווק", note: "מהבריף, דרך המודעה, ועד הטקסט בדף הנחיתה." },
    { id: "web", icon: "monitor", name: "עיצוב אתרים וממשקים", note: "כדי שמה ש־<bdi>Claude</bdi> בונה לא ייראה כמו כל מה ש־<bdi>Claude</bdi> בונה." },
    { id: "more", icon: "music", name: "מוזיקה ואוספים", note: "כתיבת שירים, וספרייה אחת ענקית." }
  ],

  skills: [
    /* ---------- Misha's own ---------- */
    {
      id: "mishas-motion", name: "mishas-motion", cat: "mine", mine: true,
      title: "מעיצוב סטטי לסרטון",
      updated: "25.12.2026", version: "גרסה 2",
      file: "mishas-motion.skill", size: "19 KB",
      flow: [["image", "עיצוב או PDF"], ["layout-grid", "סטוריבורד עם הערות"], ["film", "סרטון"]], tools: ["ae"], art: "layers",
      what: "נותנים לו עיצוב, אפילו <bdi>PDF</bdi> בלבד. הוא מפרק אותו לשכבות, מציע שלושה סיפורים במילים, בונה סטוריבורד עם תיבת הערה מתחת לכל פריים, ומנפיש בקוד או ב־<bdi>After Effects</bdi>. לפני שהוא מראה לכם משהו הוא עובר על רשימת בדיקות: טקסט שנוגע בצורה, רגע קפוא, ניגודיות, עוצמת סאונד.",
      story: "התחלתי משני פרויקטים פתוחים של אחרים, אחד של <bdi>Charlie Hills</bdi> ואחד של <bdi>LottieFiles</bdi>, והלבשתי עליהם את הטעם שלי. מאז, כל הערה שאני נותן בסרט הופכת לשורה בקובץ אחד, <bdi>MOTION.md</bdi>. \"טקסט לא נוגע בצורה\" נכנס כי זה קרה. \"המוזיקה לא נחתכת באמצע\" נכנס כי שמעתי את החיבור. בגרסה 2 נוספו 19 כללים כאלה, מהסרטים של נובמבר ודצמבר.",
      more: [["המדריך המלא: מ־PDF לסרטון", "../mishas-motion/index.html"]]
    },
    {
      id: "lyric-motion-director", name: "lyric-motion-director", cat: "mine", mine: true,
      title: "במאי לקליפ מילים",
      updated: "27.10.2026", version: "גרסה 2",
      file: "lyric-motion-director.skill", size: "17 KB",
      flow: [["music", "שיר ומילים"], ["timer", "תזמון כל מילה"], ["clapperboard", "קליפ מילים"]], tools: ["ae"], art: "words",
      what: "לקליפים שבהם המילים הן השחקן הראשי. הוא מתזמן כל מילה לרגע שבו היא מושרת, מתכנן רעיון אחד לכל שורה, ושומר על מצלמה חלקה ועל עברית מימין לשמאל. מגיע עם כלי בדיקה שמוצאים פריים שחור, רגע שעומד במקום ומילה שנכנסה מאוחר.",
      story: "הגרסה הראשונה נכתבה ב־27.10.2026, אחרי 44 השניות הראשונות של הקליפ \"רחמים\". כבר אז היה ברור שאני חוזר על אותן הערות. כשהקליפ המלא הסתיים, 4:12 דקות, נכתבה גרסה 2 עם כל מה שקרה בדרך. למחרת יצא איתו \"אין בריף\".",
      more: [["איך נעשה הקליפ \"אין בריף\"", "../ain-brief/index.html"]]
    },
    {
      id: "seedance-25-misha", name: "seedance-25-misha", cat: "mine", mine: true,
      title: "פרומפטים ל־Seedance 2.5, כולל ליפסינק",
      updated: "25.12.2026", version: "",
      file: "seedance-25-misha.skill", size: "9 KB",
      flow: [["mic", "קול מוקלט"], ["pen-line", "פרומפט שנועל אותו"], ["video", "דמות שמדברת"]], tools: ["seedance"], art: "voice",
      what: "כותב פרומפט נקי ל־<bdi>Seedance 2.5</bdi>: בלי מוזיקה, בלי כתוביות ובלי פסים שחורים, עם סיכום קצר בעברית. החלק החשוב הוא השיטה לדמות שמדברת בקול שהקלטתם מראש, וטבלה של יותר מ־20 תקלות: מה רואים, למה זה קרה, ומה לשנות קודם.",
      story: "ב־12.11.2026 ביקשתי מהמודל להניע שפתיים לפי קריינות מוכנה. הוא החליט להקליט אותה מחדש, ויצא ג'יבריש שנשמע כמו ערבית. מהטייקים שכן הצליחו חולצה השיטה: הקול נכנס בתוך וידאו קטן, הפרומפט נועל אותו, ואחרי כל טייק משווים את המילים למקור. ומה שלא הצליח מצלמים מחדש, לא מתקנים."
    },
    {
      id: "brand-book", name: "brand-book", cat: "mine", mine: true,
      title: "ספר מותג מהחומרים שכבר יש לכם",
      updated: "25.12.2026", version: "",
      file: "brand-book.skill", size: "13 KB",
      flow: [["store", "לוגו, תפריט, צילומי מסך"], ["message-circle-question-mark", "שאלות קצרות"], ["book-open", "ספר מותג"]], art: "steps",
      what: "זורקים לו לוגו, תפריט, צילומי מסך מהאינסטגרם או קישור לאתר. הוא מראה מה כבר קיים ומה חסר, שואל רק את מה שהחומרים לא עונים עליו, שלוש או ארבע שאלות בכל פעם, ובסוף מגיש ספר מותג קצר להדפסה. לא בטוחים בתשובה? כותבים \"תציע\".",
      story: "זה מדריך המיתוג שלי, 14 שלבים, שהפך לסקיל. המבחן שלו פשוט: מעצב שלא מכיר את העסק צריך להמשיך מהספר בלי לשאול שאלה אחת. כל שאלה שהוא כן שואל היא שורה שחסרה בספר.",
      more: [["מדריך המיתוג", "../branding/index.html"]]
    },
    {
      id: "seedance-prompt-builder-misha", name: "seedance-prompt-builder-misha", cat: "mine", mine: true,
      title: "פרומפטים לווידאו, הבסיס",
      updated: "25.12.2026", version: "",
      file: "seedance-prompt-builder-misha.skill", size: "6 KB",
      flow: [["image", "תמונה או סצנה"], ["layers", "אחד מארבעה מצבים"], ["file-text", "פרומפט וידאו"]], tools: ["seedance", "higgsfield"],
      what: "הופך תמונה, סצנה או סטוריבורד לפרומפט וידאו מסודר, ל־<bdi>Seedance</bdi>, ל־<bdi>Higgsfield</bdi> ולמודלים דומים. ארבעה מצבים: שוט אחד, רצף שוטים, הנפשה של תמונה, ושחזור לפי רפרנס.",
      story: "סקיל מוקדם שלי, מיוני 2026. הוא בנוי סביב טעות אחת שחוזרת: מי שבא מעריכה כותב למודל \"זום עם קיפריימים\". המודל לא מכיר טיימליין. הוא מכיר מצלמה שמתקרבת לאט לדמות. ל־<bdi>Seedance 2.5</bdi> אני כבר עובד עם הסקיל החדש יותר, אבל הכלל הזה נכון לכל מודל."
    },

    /* ---------- video prompts ---------- */
    {
      id: "wan4-prompts", name: "wan4-prompts", cat: "video", title: "וידאו של 45 שניות ב־Wan 4",
      by: "", license: "", link: "", file: "wan4-prompts.skill", size: "75 KB",
      flow: [["pen-line", "רעיון לסצנה"], ["list-checks", "22 חוקים ובדיקה"], ["video", "עד 45 שניות"]], tools: ["wan", "higgsfield"],
      what: "כותב, בודק ומתקן פרומפטים לקליפים של עד 45 שניות, עם כמה שוטים או בטייק אחד. בפנים 22 חוקים, תבניות מוכנות, וסקריפט שבודק את הפרומפט לפני ששולחים אותו.",
      story: "כל חוק כאן מציין איזו תקלה הוא מונע. למשל: לא מזכירים את המצלמה ליד פנים, כי אז כולם מסתכלים לעדשה. לא כותבים \"אין ינשוף\", כי יופיע ינשוף. לפי הטקסט, זה ידע שנאסף מכמה צוותי הפקה. ב־15.12.2026 נוסף אצלי פרק של 25 אפקטים, ואותו עוד לא ניסיתי. קודמת לו גרסה בשם <bdi>happy-wan-director</bdi>."
    },
    {
      id: "seedance-spatial-director", name: "seedance-spatial-director", cat: "video", title: "מי עומד איפה בפריים",
      by: "", license: "", link: "", file: "seedance-spatial-director.skill", size: "9 KB",
      flow: [["user-round", "דמות"], ["crosshair", "מיקום, מבט ומצלמה"], ["camera", "שוט אחד מדויק"]], tools: ["seedance"], art: "frame",
      what: "לשוט אחד שצריך להיות מדויק: מיקום הדמות בפריים, התנוחה, כיוון המבט, העומק, תנועת המצלמה והפריים האחרון.",
      story: "רוב הפרומפטים מתארים אווירה. זה כותב הוראות בימוי: הדמות בשליש השמאלי, מסתכלת ימינה, והמצלמה נעצרת כאן. הוא הסתובב אצלי בשני שמות, גם <bdi>seedance-2-pro-director</bdi>, עד שהשוויתי את הקבצים והתברר שהתוכן זהה."
    },
    {
      id: "seedance-effects-density", name: "seedance-effects-density", cat: "video", title: "כמה אפקטים בכל שנייה",
      by: "", license: "", link: "", file: "seedance-effects-density.skill", size: "7 KB",
      flow: [["file-text", "בריף"], ["clapperboard", "רשימת שוטים"], ["chart-no-axes-column", "מפת אפקטים"]], tools: ["seedance"], art: "density",
      what: "מפרק בריף לרשימת שוטים, ולכל שוט רושם את האפקטים שלו. בסוף מקבלים גם מפה: איפה הסרטון עמוס, איפה הוא נושם, ואיך האנרגיה עולה ויורדת.",
      story: "העיקרון שלו טוב לכל עורך: ניגוד עושה את העבודה. הילוך איטי אחרי קטע מהיר חזק יותר משני קטעים מהירים ברצף. היו לי ממנו שלושה עותקים בשלושה שמות."
    },
    {
      id: "seedance-footage-vfx", name: "seedance-footage-vfx", cat: "video", title: "אפקטים על צילום קיים",
      by: "", license: "", link: "", file: "seedance-footage-vfx.skill", size: "7 KB",
      flow: [["video", "צילום קיים"], ["shield-check", "מה אסור לשנות"], ["wand-sparkles", "אפקט בתוך הצילום"]], tools: ["seedance"],
      what: "כשכבר יש סרטון מצולם ורוצים לשנות בו משהו: להצית שיער, להחליף את הרקע, להושיב יצור ענק על בניין, או לתאם זום למילה מסוימת.",
      story: "כמעט כל הסקילים לווידאו מתחילים מדף ריק. זה מתחיל מהצילום שלכם, ולכן חצי מהעבודה שלו היא לומר למודל מה אסור לשנות."
    },
    {
      id: "cinematic-prompt-builder", name: "seedance-Higgsfield-cinematic-prompt-builder", cat: "video", title: "פרומפט קולנועי לכל סגנון",
      by: "", license: "", link: "", file: "seedance-higgsfield-cinematic-prompt-builder.skill", size: "14 KB",
      flow: [["pen-line", "רעיון"], ["list-checks", "חמישה עקרונות"], ["file-text", "פרומפט להדבקה"]], tools: ["seedance", "higgsfield"],
      what: "כותב פרומפט מוכן להדבקה לכל סוג סרטון: צילום חי, אנימציה, משחק מחשב, צילום מרחפן, מוצר או מפלצות.",
      story: "השם ארוך, הרעיון קצר: מקבלים את הפרומפט עצמו, לא הסבר על איך כותבים פרומפט. חמישה עקרונות קבועים נשמרים בכל סגנון."
    },
    {
      id: "seedance-kling-veo", name: "prompting-seedance · kling · veo", cat: "video", title: "שלושה מודלים, שלושה סקילים",
      by: "", license: "", link: "",
      files: [{ label: "Seedance", file: "prompting-seedance.skill", size: "30 KB" }, { label: "Kling", file: "kling-prompting.skill", size: "21 KB" }, { label: "Veo", file: "prompting-veo.skill", size: "29 KB" }],
      flow: [["pen-line", "רעיון"], ["wrench", "מגבלות ותקלות"], ["file-text", "פרומפט לכל מודל"]], tools: ["seedance", "kling", "veo"],
      what: "שלישייה: אחד ל־<bdi>Seedance 2.0</bdi>, אחד ל־<bdi>Kling</bdi> ואחד ל־<bdi>Veo 3</bdi>. כל אחד מכיר את הגרסאות של המודל שלו, את המגבלות ואת התקלות הנפוצות.",
      story: "כל מודל שובר את הפרומפט אחרת, ולכן אין פרומפט אחד לכולם. ב־<bdi>Kling</bdi>, למשל, יש פתרון להפקה שנתקעת על 99%. הקבצים הגיעו אליי בארכיון בשם \"בוסידן\"."
    },

    /* ---------- watching video ---------- */
    {
      id: "claude-watch", name: "claude-watch", cat: "watch", title: "צופה בסרטון כמו עורך",
      by: "taoufik", license: "MIT", link: "https://github.com/taoufik123-collab/claude-watch",
      flow: [["video", "סרטון"], ["eye", "פריימים ותמלול"], ["file-text", "דוח מסודר"]], art: "opening",
      what: "מוציא פריים מכל סצנה, סופר חיתוכים לדקה, מתמלל, ומסתכל בצפיפות על עשר השניות הראשונות. בסוף מקבלים דוח מסודר.",
      story: "התשומת לב לפתיחה היא כל הסיפור. שם מחליטים אם להמשיך לצפות, ולכן שם הסקיל מסתכל הכי מקרוב. שימושי כדי לפרק סרטון שעבד ולהבין למה."
    },
    {
      id: "watch-skill", name: "watch-skill", cat: "watch", title: "וידאו שאפשר לחפש בו",
      by: "oxbshw", license: "MIT", link: "https://github.com/oxbshw/watch-skill",
      flow: [["link", "קישור או קובץ"], ["message-circle-question-mark", "שאלה שלכם"], ["timer", "תשובה עם הדקה"]],
      what: "הופך סרטון, מקישור או מהמחשב, לתוכן שאפשר לשאול עליו שאלות ולקבל תשובה עם הדקה המדויקת. לפי היוצר, הוא תומך ביותר מ־1,800 אתרים.",
      story: "יש בו חלק בשם <bdi>THE LOOP</bdi>: <bdi>Claude</bdi> בונה משהו, מצלם את המסך, צופה בעצמו ומתקן. כלומר לא רק ללמוד מסרטונים של אחרים, אלא גם לבדוק את מה שהוא עשה."
    },

    /* ---------- ads and marketing ---------- */
    {
      id: "higgsfield-content-factory", name: "higgsfield-content-factory", cat: "ads", title: "מפעל למודעות בסגנון גולשים",
      by: "Adil Aliyev", license: "לא צוין", link: "https://github.com/OSideMedia/higgsfield-ai-prompt-skill", linkLabel: "למאגר שמכיל גרסה שלו",
      flow: [["search", "מחקר ותכנון"], ["video", "הפקה"], ["megaphone", "פרסום ודוח עלויות"]], tools: ["higgsfield"],
      what: "קמפיין שלם בחמישה שלבים: מחקר, תכנון, הפקה ב־<bdi>Higgsfield</bdi>, פרסום, ודוח עלויות בסוף.",
      story: "העותק שלי עבר שינוי. נוספו לו שלושה כללים: בלי ביקורות מומצאות, הבדל אמיתי בין מודעה למודעה, וסרט אחד שלם במקום קטעים מודבקים. את הראשון שווה להוסיף לכל סקיל שמייצר מודעות."
    },
    {
      id: "video-ad-generator", name: "video-ad-generator", cat: "ads", title: "תסריטים לסרטוני פרסומת",
      by: "Creatify AI", license: "MIT", link: "https://github.com/Creatify-AI/video-ad-generator",
      flow: [["package", "מוצר"], ["quote", "נוסחת פתיחה"], ["scroll-text", "תסריט וגרסאות"]],
      what: "שואל על המוצר, בוחר אחת מחמש נוסחאות פתיחה, כותב תסריט ומכין גרסאות להשוואה.",
      story: "נבנה בחברה שמוכרת הפקת מודעות, אבל החלק של הכתיבה עובד גם בלי להתחבר לשירות שלה. זה בעצם מה ששווה: מבנה מסודר של מודעה קצרה."
    },
    {
      id: "marketingskills", name: "marketingskills", cat: "ads", title: "36 סקילים לשיווק",
      by: "Corey Haines", license: "MIT", link: "https://github.com/coreyhaines31/marketingskills",
      flow: [["store", "מי אתם ולמי מוכרים"], ["library", "הסקיל לנושא"], ["megaphone", "תוכן שיווקי"]], art: "hub",
      what: "קידום בגוגל, כתיבה, דפי נחיתה, מודעות, דוא\"ל, תמחור, השקות ועוד. לכל נושא סקיל נפרד.",
      story: "החלק החכם הוא הסדר. סקיל אחד, <bdi>product-marketing-context</bdi>, כותב פעם אחת מי אתם ולמי אתם מוכרים, וכל השאר קוראים אותו קודם. ככה לא מסבירים את העסק מחדש בכל שיחה. מתחילים ממנו."
    },
    {
      id: "carousel", name: "carousel", cat: "ads", title: "קרוסלה לאינסטגרם",
      by: "", license: "", link: "",
      flow: [["pen-line", "נושא"], ["list-checks", "תוכנית לאישור"], ["images", "חמש עד שבע תמונות"]], tools: ["instagram"],
      what: "ערכה שמכינה פוסט קרוסלה של חמש עד שבע תמונות: נושא, כותרת פתיחה, תמונות וסיום. צריך מפתח לשירות התמונות <bdi>kie.ai</bdi>.",
      story: "יותר מתכון מאשר סקיל: מעתיקים תיקייה, מדביקים הודעה אחת, עונים על כמה שאלות. הוא מראה תוכנית ומחכה לאישור לפני שהוא מוציא כסף על תמונות, וזה הרגל טוב לכל סקיל."
    },
    {
      id: "launch-motion", name: "launch-motion", cat: "ads", title: "סרטון השקה למוצר",
      by: "", license: "", link: "https://higgsfield.ai/@sanjii/blogs/how-to-make-saas-launch-videos-with-claude-motion-skill-prompts",
      flow: [["file-text", "בריף ומסכים"], ["terminal", "בנייה בקוד"], ["film", "סרטון של 30 שניות"]], tools: ["remotion", "figma"],
      what: "סרטון של 30 שניות למוצר תוכנה, בנוי בקוד עם <bdi>Remotion</bdi>. מקבל בריף, סטוריבורד ומסכים מ־<bdi>Figma</bdi>.",
      story: "חלק מהכללים שלו נכנסו אל <bdi>mishas-motion</bdi>: סמן העכבר זז בקשת ולא בקו ישר, כל לחיצה מורגשת, ומסך שהמצלמה מתקרבת אליו נבנה מחדש ולא מצולם. מי שהתקין את שלי כבר קיבל אותם."
    },

    /* ---------- web and interface ---------- */
    {
      id: "impeccable", name: "impeccable", cat: "web", title: "שפה מדויקת לעיצוב ממשקים",
      by: "Paul Bakaus", license: "Apache 2.0", link: "https://github.com/pbakaus/impeccable",
      flow: [["monitor", "ממשק"], ["search", "פקודות ביקורת"], ["palette", "ליטוש"]],
      what: "מלמד את <bdi>Claude</bdi> עיצוב ממשקים לעומק: טיפוגרפיה, צבע, ריווח ותנועה, עם פקודות לביקורת ולליטוש.",
      story: "כשמבקשים \"תעשה את זה יפה יותר\" מקבלים את אותו עיצוב עם עוד צל. כאן יש מילים מדויקות יותר, וגם רשימה של הרגלים שמסגירים עיצוב שנוצר ב־<bdi>AI</bdi>."
    },
    {
      id: "taste-skill", name: "taste-skill", cat: "web", title: "טעם, בקובץ",
      by: "Leonxlnx", license: "MIT", link: "https://github.com/Leonxlnx/taste-skill",
      flow: [["globe", "אתר"], ["swatch-book", "כללי עיצוב"], ["star", "תוצאה פחות גנרית"]],
      what: "כללי עיצוב לאתרים שנבנים עם <bdi>AI</bdi>, כדי שהתוצאה תהיה פחות גנרית. כולל כמה וריאציות לסגנונות שונים.",
      story: "השם אומר הכל. טעם הוא בסוף אוסף של החלטות שמישהו כתב. לא חייבים להסכים עם כולן, וזו הזדמנות טובה לכתוב את שלכם."
    },
    {
      id: "ui-ux-pro-max", name: "ui-ux-pro-max", cat: "web", title: "קטלוג עיצוב שאפשר לשלוף ממנו",
      by: "nextlevelbuilder", license: "MIT", link: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      flow: [["package", "סוג המוצר"], ["search", "חיפוש בקטלוג"], ["swatch-book", "סגנון, צבע ופונט"]], art: "catalog",
      what: "80 סגנונות, 194 פלטות צבע, 74 זוגות פונטים ו־141 הנחיות לחוויית משתמש. <bdi>Claude</bdi> מחפש בהם לפי סוג המוצר.",
      story: "ההפך מסקיל של טעם: לא דעה אחת, אלא מחסן. טוב להתחלה, כשעוד לא יודעים לאן הולכים. באתר בעברית שווה לבדוק שהפונט שהוא מציע בכלל תומך בעברית."
    },
    {
      id: "frontend-design-audit", name: "frontend-design-audit", cat: "web", title: "ביקורת לממשק קיים",
      by: "mistyhx", license: "MIT", link: "https://github.com/mistyhx/frontend-design-audit",
      flow: [["monitor", "מסך קיים"], ["list-checks", "15 עקרונות"], ["gauge", "ציון חומרה"]], art: "severity",
      what: "עובר על מסך לפי 15 עקרונות שימושיות, ולכל בעיה נותן ציון חומרה מ־0 עד 4.",
      story: "קובץ טקסט אחד, בלי התקנה מסובכת. הציונים הם העיקר: במקום רשימה של שלושים הערות, יודעים מה לתקן היום ומה יכול לחכות."
    },

    /* ---------- music and collections ---------- */
    {
      id: "songwriting", name: "songwriting-and-ai-music", cat: "more", title: "כתיבת שירים ל־Suno",
      by: "Teknium · Nous Research", license: "MIT", link: "https://github.com/NousResearch/hermes-agent", linkLabel: "למאגר Hermes Agent",
      flow: [["pen-line", "רעיון לשיר"], ["type", "מבנה, חריזה, הברות"], ["music", "שיר מושר"]], tools: ["suno"],
      what: "מבנה של שיר, חריזה, הברות והדגשות, ואיך כותבים את כל זה ל־<bdi>Suno</bdi> כך שהוא ישיר את מה שהתכוונתם.",
      story: "חלק מ־<bdi>Hermes Agent</bdi>, עוזר פתוח של <bdi>Nous Research</bdi>. הסדר שלו נכון: קודם שיר טוב, ורק אחר כך פרומפט."
    },
    {
      id: "vibe-skills", name: "Vibe-Skills", cat: "more", title: "340 סקילים בחבילה אחת",
      by: "foryourhealth111-pixel", license: "Apache 2.0", link: "https://github.com/foryourhealth111-pixel/Vibe-Skills",
      flow: [["message-square", "משימה"], ["library", "בחירה מתוך 340"], ["puzzle", "הסקיל המתאים"]], art: "dots",
      what: "אוסף של כ־340 סקילים בכל תחום, עם מנגנון שבוחר איזה מהם לטעון לכל משימה.",
      story: "ככל שיש יותר סקילים, קשה יותר ל־<bdi>Claude</bdi> לבחור את הנכון. האוסף הזה מנסה לפתור בדיוק את זה. לא חייבים להתקין את כולו: אפשר לפתוח אותו כמו ספרייה, ולקחת רק את מה שצריך."
    }
  ],

  /* newest first */
  log: [
    ["02.01.2027", "ירד מהספרייה: <bdi>seedance-prompter</bdi>, שנכתב ל־<bdi>Seedance 2.0</bdi> הישן. נוספו להורדה: <bdi>wan4-prompts</bdi>, <bdi>seedance-spatial-director</bdi>, <bdi>seedance-effects-density</bdi>, <bdi>seedance-footage-vfx</bdi>, <bdi>seedance-Higgsfield-cinematic-prompt-builder</bdi> והשלישייה ל־<bdi>Seedance</bdi>, <bdi>Kling</bdi> ו־<bdi>Veo</bdi>. ל־<bdi>launch-motion</bdi> נוסף קישור למקור."],
    ["25.12.2026", "העמוד עלה, עם 25 סקילים. <bdi>mishas-motion</bdi> בגרסה 2, ולראשונה להורדה: <bdi>seedance-25-misha</bdi>, <bdi>brand-book</bdi> ו־<bdi>seedance-prompt-builder-misha</bdi>."]
  ]
};
