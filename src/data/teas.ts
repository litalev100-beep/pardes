import lilithImg from '../assets/characters/lilith.png'
import shabririImg from '../assets/characters/shabriri.webp'
import golemImg from '../assets/characters/golem.webp'
import agratImg from '../assets/characters/agrat.webp'
import gabrielImg from '../assets/characters/gabriel.webp'
import naamaImg from '../assets/characters/naama.webp'
import type { IngredientIconId } from './ingredientIcons'

export interface SpellLayoutConfig {
  /** Top-right title box width (% of inner spell container width) */
  titleSpacerWidth: string
  /** Top-right title box height (% of inner spell container height) */
  titleSpacerHeight: string
  /** Vertical push before character spacer on bottom-left (% of inner height) */
  charPushHeight: string
  /** Bottom-left character spacer width (% of inner spell container width) */
  charSpacerWidth: string
  /** Bottom-left character spacer height (% of inner spell container height) */
  charSpacerHeight: string
  /** Font size of incantation in cqi units */
  spellFontSize: string
  /** Line height of incantation */
  spellLineHeight: number
  /** Front title font size in cqi */
  frontTitleSize: string
  /** Spell title font size in cqi */
  spellTitleSize: string
  /** Front character height (% of card height) */
  frontCharHeight: string
  /** Front character top (% of card height) */
  frontCharTop: string
  /** Spell character height (% of card height) */
  spellCharHeight: string
  /** Spell character top (% of card height) */
  spellCharTop: string
  /** Spell character left (% of card width) */
  spellCharLeft: string
}

export interface TeaCharacter {
  id: 'lilith' | 'shabriri' | 'golem' | 'agrat' | 'gabriel' | 'naama'
  name: string
  image: string
  bg: string
  accent: string
  accentRgb: string
  /** Light colour of the name and traits on the box banner */
  highlight: string
  traits: [string, string, string]
  ingredients: [IngredientIconId, IngredientIconId, IngredientIconId, IngredientIconId]
  essence: string
  note: string
  incantation: string
  spellLayout: SpellLayoutConfig
}

const SHABRIRI_INCANTATION =
  'מזמן הדין כסא לחתמתא ולנטרתא דביתיה ודירתיה ואינתתיה ובנוהי ובנתיה דפלניא בר פלניתא. אסירין וחתימין כל שידין ודיוין וליליתא דכריתא ונקבתא, ורוחין בישתא, ומבכלתא, ולוטתא, ונדרי, וחרשין בישין, ושברירי ברירי רירי ירי רי. בשמתא דשלח עליכון רבי יהושע בר פרחיא: אומיתי עליכון ביקרא דאבוכון וביקרא דאימכון, דתקבלון גיטיכון ופיטוריכון כמה דכתבין שידין גיטין לנשיהון ותוב לא הדרין עליהון. דהכדין אמר לכון רבי יהושע בר פרחיא: גיטא אתא לנא מעבר ימא, ואישתכח כתיב ביה דאימכון פלחן שמה ואבוכון פלחדד. שקולו גיטיכון וקבילו מומתכון ופוקו ואתרחקו מן ביתיה ומן ערסיה ומן בית משכביה בארבע רוחתיה. מחתמא ביתא הדין בעזקתיה דשלמה מלכא בר דויד, ובשום מיכאל, גבריאל, רפאל, אוריאל, סרפיאל ומטטרון איסרא רבא. ויאמר ה אל השטן יגער ה בך השטן. אמן אמן סלה.'

export const TEA_CHARACTERS: TeaCharacter[] = [
  {
    id: 'lilith',
    name: 'לילית',
    image: lilithImg,
    bg: '#26191b',
    accent: '#dd3894',
    accentRgb: '221, 56, 148',
    highlight: '#e9e1c0',
    traits: ['אומץ', 'נאמנות לעצמך', 'קבלה עצמית מלאה'],
    ingredients: ['hibiscus', 'ginger', 'rosepetals', 'anis'],
    essence: 'חליטה מתוקה שמזכירה לך את הליבה החזקה שבתוכך.',
    note: 'בהשראת קערות השבעה מנדאיות וארמיות עתיקות להגנה מפני חלומות רעים.',
    incantation:
      'באזיקים של ברזל ואסורות הליליות בשרשרות של עור. בשמם של החיים הגדולים, ובשמו של מנדא דחייא, הרופא, אדון כל הרפואות. רפואה וחימוש וחתימה ושמירה גדולה של חוזקה תהיה לו, ותשמור את ביתו, מעונו, היכלו ובניינו. ואת אשתו ואת בניו הזכרים ואת בנותיו הנקבות ואת גופו של מאהאן בן זאדוי ואשתו מאבורזאק בת ובאהריזאג. אסורים הסהירים באזיקים של ברזל, ואסורות הליליות בשלשלות של עופרת. אסורים הדיווים הזכרים המכשפים, ואסורות הליליות הנקבות המכשפות, המראות חלומות שנואים ודמויות שנואות לבני אנוש [ולבניו של] אדם, ומטמאים אותם ומעמידים אותם בערפילים הגדולים של החושך. אסורים כל הרוחות הרעות, המציקות והמצחינות והמסריחות, שראשיהן לא יישאו וזוהר פניהם לא ירימו, ולרעה לא יביטו עליו, על גופו וביתו ואשתו ובניו ובנותיו של מאהאן בן זאדוי ועל אשתו מאבורזאק בת ובאהריזאג ועל בניהם הזכרים ועל בנותיהן הנקבות.',
    spellLayout: {
      titleSpacerWidth: '44.5%',
      titleSpacerHeight: '11.5%',
      charPushHeight: '54.5%',
      charSpacerWidth: '39%',
      charSpacerHeight: '45.5%',
      spellFontSize: '3.60cqi',
      spellLineHeight: 1.36,
      frontTitleSize: '19.5cqi',
      spellTitleSize: '14cqi',
      frontCharHeight: '44%',
      frontCharTop: '25.5%',
      spellCharHeight: '39%',
      spellCharTop: '56%',
      spellCharLeft: '4.8%',
    },
  },
  {
    id: 'shabriri',
    name: 'שברירי',
    image: shabririImg,
    bg: '#1d1d1b',
    accent: '#96a14d',
    accentRgb: '150, 161, 77',
    highlight: '#fef4db',
    traits: ['צלילות מחשבתית', 'פירוק פחדים', 'האטה זהירה'],
    ingredients: ['citrus', 'lavender', 'anis', 'ginger'],
    essence: 'חליטה בטעם עמוק שעוזרת להביט במציאות בצורה חדשה ורגועה יותר.',
    note: 'בהשראת לחש שברירי העתיק מן התלמוד ומקערות ההשבעה של בבל.',
    incantation:
      SHABRIRI_INCANTATION,
    spellLayout: {
      titleSpacerWidth: '50%',
      titleSpacerHeight: '11.2%',
      charPushHeight: '53.5%',
      charSpacerWidth: '38.5%',
      charSpacerHeight: '46.5%',
      spellFontSize: '3.66cqi',
      spellLineHeight: 1.38,
      frontTitleSize: '18.5cqi',
      spellTitleSize: '13.5cqi',
      frontCharHeight: '47%',
      frontCharTop: '24%',
      spellCharHeight: '39.5%',
      spellCharTop: '55.5%',
      spellCharLeft: '5.5%',
    },
  },
  {
    id: 'golem',
    name: 'גולם',
    image: golemImg,
    bg: '#14161d',
    accent: '#5c4fa1',
    accentRgb: '92, 79, 161',
    highlight: '#cde2e4',
    traits: ['מנוחה', 'שמירה על גבולות', 'יציבות רגשית'],
    ingredients: ['ashwagandha', 'motherwort', 'raspberryleaf', 'lavender'],
    essence: 'חליטה אדמתית שמחברת את הלב לגבולות הנכונים לו ומפיגה מתחים רגשיים.',
    note: 'בהשראת מסורת ספר יצירה, המילה אמת ומעשה הגולם מן הפולקלור היהודי.',
    incantation:
      'זמן הדין כסא לחייותא ולקיומא ולנטרתא דגולמא דין, דאתצייר ואתעביד מן עפרא דארעא בתולתא ומיא חייא, למהוי נטורא וסעודא ושמשא מהימנא לביתיה ולדירתיה ולקניניה דפלניא בר פלניתא, בייממא ובליליא, במיעל ובמיפק. אסירין וחתימין ומבטלין כל שידין ודיוין וליליתא דכריתא ונקבתא, ורוחין בישתא, ושברירי ברירי רירי ירי רי, וכל עינא בישא וחרשין בישין, דלא יקרבון ולא ישלטון ולא יבלבלון לגולמא דין, לא ברישיה ולא בעינוהי ולא בלביה ולא בידוהי ולא ברגלוהי. אמיתי ואשבעית עלך, עפרא דארעא, בשום רזי דספר יצירה, ובשבעין ותרין שמהן קדישין, ובעשרין ותרין אתוון יסודן דבהון אתברי עלמא: אלף בית גימל דלת הא וו זין חית טית יוד כף למד מם נון סמך עין פא צדי קוף ריש שין תו. אמת חתים על מצחיה, אמת קאים בלביה, אמת מהלך בכל איברוהי, ושם המפורש שרי תחות לישניה. ובעדנא דימחון אלף מן מצחיה או ישקלון שמא מן פומיה, ייזול ויתבטל ויהדר לעפריה בשלמא ובניחא, ולא יזיק לשום בריה בעלמא. מחתמא דמותא הדא בעזקתיה דשלמה מלכא בר דויד, ובשמתא דרבי יהושע בר פרחיא, ובשום מיכאל, גבריאל, רפאל, אוריאל, סרפיאל ומטטרון שר הפנים. גלמי ראו עיניך ועל ספרך כלם יכתבו ימים יצרו ולא אחד בהם. וייצר ה אלהים את האדם עפר מן האדמה ויפח באפיו נשמת חיים ויהי האדם לנפש חיה. יברכך ה וישמרך, יאר ה פניו אליך ויחנך, ישא ה פניו אליך וישם לך שלום. אמן אמן סלה.',
    spellLayout: {
      titleSpacerWidth: '37.5%',
      titleSpacerHeight: '11.5%',
      charPushHeight: '55.5%',
      charSpacerWidth: '45%',
      charSpacerHeight: '44.5%',
      spellFontSize: '3.00cqi',
      spellLineHeight: 1.32,
      frontTitleSize: '19.5cqi',
      spellTitleSize: '14cqi',
      frontCharHeight: '47%',
      frontCharTop: '24%',
      spellCharHeight: '36.5%',
      spellCharTop: '58.5%',
      spellCharLeft: '4.5%',
    },
  },
  {
    id: 'agrat',
    name: 'אגרת',
    image: agratImg,
    bg: '#201d18',
    accent: '#92572d',
    accentRgb: '146, 87, 45',
    highlight: '#faeac7',
    traits: ['צלילות מחשבתית', 'איזון השגרה', 'חופש רגשי'],
    ingredients: ['raspberryleaf', 'sage', 'rosemary', 'pinkpepper'],
    essence: 'חליטה רכה שמחזירה את המיקוד פנימה ומאזנת את העומס הרגשי.',
    note: 'בהשראת אגרת בת מחלת מן התלמוד ומן הפולקלור היהודי.',
    incantation:
      'מזמן הדין כסא לשחרורא ולאסותא דדעתא דפלניתא בת פלניתא. אגרת בת מחלת, דמהלכא בליליא ובצפרא, אשבעית עלך דתפתחי כל קטרין דלבא, וכל אסורין דמחשבתא, וכל טרדין דיומא. שריין ופטירין כל דאגין ולחצין ובלבולין, ורוחא כבדתא, ולבא עמוסא. לא ירכבון עלה ולא יכבלון יתה, לא בביתה ולא באורחה, לא בקומה ולא בשכבה. יהא יומא וליליא שקילין כחדא, עבידתא בזמנה ונייחא בזמנה. בשום עלי פטלא ומרוותא, בשום רוזמרינא דדכרנא ופלפלא ורדא, תתפתח דעתה כתרעא לשמיא, ותיפוק לחירותא מן עקתא לרווחא. כמה דנפקא צפרא מן חשוכא, כן תיפוק נשמתה מן כל אסורא. בשמתא דרבי יהושע בר פרחיא, ובשום מיכאל, גבריאל, רפאל, אוריאל. שריר וקים, אמן אמן סלה.',
    spellLayout: {
      titleSpacerWidth: '40%',
      titleSpacerHeight: '11.5%',
      charPushHeight: '55.5%',
      charSpacerWidth: '44%',
      charSpacerHeight: '44.5%',
      spellFontSize: '3.40cqi',
      spellLineHeight: 1.36,
      frontTitleSize: '19.5cqi',
      spellTitleSize: '14cqi',
      frontCharHeight: '47%',
      frontCharTop: '24%',
      spellCharHeight: '36.5%',
      spellCharTop: '58.5%',
      spellCharLeft: '4.5%',
    },
  },
  {
    id: 'gabriel',
    name: 'גבריאל',
    image: gabrielImg,
    bg: '#17181b',
    accent: '#4c9997',
    accentRgb: '76, 153, 151',
    highlight: '#e9edf1',
    traits: ['התמדה', 'חסד והכלה', 'תקשורת בהירה'],
    ingredients: ['lavender', 'motherwort', 'cinnamon', 'ginger'],
    essence: 'חליטה עדינה שמרככת את הלב ועוזרת לגשר על פערים בין הפנים לחוץ.',
    note: 'בהשראת המלאך גבריאל, ששמו נקרא לשמירה בקערות ההשבעה.',
    incantation:
      'מזמן הדין כסא לחיזוקא ולחסדא דביתיה ודירתיה דפלניא בר פלניתא. בשום גבריאל מלאכא רבא, דנהורא דיליה כנורא, אשבעית עלך דתפתח שפוותיה למללא ברירא, ותפתח אודניה למשמע בניחותא. לא תתעכב מילתא בגרוניה ולא תהוי לישניה כבדא, ולא ינפקון מן פומיה מילין דרוגזא. יתוסף ליה חילא להתמדה, יומא בתר יומא, כטלא דנחית ולא פסיק. לביה יהא רוויח כמאנא דמקבל, חסדא וחנינתא לנפשיה ולחברוהי. בשום לבנדרא דשינתא וזנב אריא דגבורתא, בשום קנמון וזנגבילא דמחממין גרמוהי, תתיישב דעתיה ויתקיים לביה. וכל קטטא ופלוגתא ושתיקותא קשיתא יתבטלון ויעדון מן ביתיה. בעזקתיה דשלמה מלכא בר דויד חתים, ובשום מיכאל, רפאל, אוריאל ומטטרון. שריר וקים, אמן אמן סלה.',
    spellLayout: {
      titleSpacerWidth: '50%',
      titleSpacerHeight: '11.5%',
      charPushHeight: '54.5%',
      charSpacerWidth: '40%',
      charSpacerHeight: '45.5%',
      spellFontSize: '3.45cqi',
      spellLineHeight: 1.36,
      frontTitleSize: '16.5cqi',
      spellTitleSize: '12.5cqi',
      frontCharHeight: '47%',
      frontCharTop: '24%',
      spellCharHeight: '37.5%',
      spellCharTop: '57.5%',
      spellCharLeft: '4.5%',
    },
  },
  {
    id: 'naama',
    name: 'נעמה',
    image: naamaImg,
    bg: '#211814',
    accent: '#aa212b',
    accentRgb: '170, 33, 43',
    highlight: '#f6ede6',
    traits: ['הרמוניה פנימית', 'רכות', 'לב פתוח'],
    ingredients: ['lavender', 'rosepetals', 'cacao', 'rosemary'],
    essence: 'חליטה כהה שמפיגה את הערפל מסביב ללב ומנקה את הנשמה מרעשים חיצוניים.',
    note: 'בהשראת נעמה מן המסורת והפולקלור היהודי.',
    incantation:
      'מזמן הדין כסא לשלמא ולרכיכותא דלבא דפלניתא בת פלניתא. נעמה, נעימתא ושפירתא, דקלה כזמרא ופסיעתה כמיא שקיטין, אשבעית עלך דתפתחי תרעי לבה ברחמי. יתרכך כל קשיותא, ויתמסי כל גלידא דקרירותא, ויתפייסון כל קלין דמתנצחין בגווה. לא תשלוט בה עינא בישא, ולא מילתא דדינא קשיא על נפשה, לא ביממא ולא בליליא. יהא לבה פתיח כורדא בצפרא, ורוחה שקיטא כימא בלא גלין. בשום לבנדרא ועלי ורדא, בשום קקאו בסימא ורוזמרינא ירוקא, ישרי שלמא בין לבה לדעתה ובין גופה לנשמתה. כל מאן דאתי לקבלה ייתי בטבו, וכל רחמי דנפקין מינה יהדרון עלה בכפלין. מחתמא ביתא הדין בארבע זויתיה בעזקתיה דשלמה מלכא, ובשום מיכאל, גבריאל, רפאל. שריר וקים, אמן אמן סלה.',
    spellLayout: {
      titleSpacerWidth: '45%',
      titleSpacerHeight: '11.5%',
      charPushHeight: '54.5%',
      charSpacerWidth: '37%',
      charSpacerHeight: '45.5%',
      spellFontSize: '3.66cqi',
      spellLineHeight: 1.36,
      frontTitleSize: '19cqi',
      spellTitleSize: '14cqi',
      frontCharHeight: '47%',
      frontCharTop: '24%',
      spellCharHeight: '39%',
      spellCharTop: '56%',
      spellCharLeft: '4.5%',
    },
  },
]
