"""Convert illustration PNGs to 512px WebP in img/ and point each lesson item at its picture.

Usage (from the project folder):  python tools/add_images.py <folder of PNGs named by item id>

Items without their own picture can borrow one through ALIAS (item id -> picture name).
"""
import os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ALIAS = {
    "zeh": "point", "zot": "point", "hu": "ish", "hi": "ishah",
    "ani": "s-ani-ish", "atah": "s-zeh-ish", "at": "s-zot-ishah",
    "s-hu-av": "av", "s-hi-em": "em", "gam": "s-gam-hi-yaldah",
    "s3-elohim-amar": "elohim", "s3-elohim-bara": "bara",
    "hayah": "s3-yeled-hayah-babayit", "et": "s3-yeled-raah-et-sus",
    "s4-yom-echad": "yom", "yehi": "s4-yehi-or", "vayehi": "or", "vayomer": "amar", "vayar": "raah", "ki": "tov",
    "s4-vayomer-ish-tov": "s3-ish-amar-tov", "s4-vayehi-erev": "erev", "penei": "tehom", "hayetah": "tohu",
    "s4-arets-tohu": "tohu", "bein": "vayavdel", "vayikra": "qara", "s4-bein-or-choshekh": "vayavdel",
    "gen1-3": "s4-yehi-or", "gen1-4": "vayavdel",
    "mitachat": "tachat", "asher": "point", "s5-tsippor-meal-bayit": "meal", "s5-dag-betokh-mayim": "s-hadag-bamayim",
    "s5-ish-asher-raah": "s3-yeled-raah-et-sus", "vayaas": "asah", "ken": "tov", "s5-vayehi-khen": "or",
    "s5-vayaas-ish-lechem": "s3-ish-asah-lechem", "s5-yom-sheni": "sheni", "s5-vayikra-av-layeled": "s3-av-qara",
    "vihi": "s4-yehi-or", "mavdil": "vayavdel", "gen1-7": "rakia", "gen1-8": "shamayim", "yamim": "yam",
    "yikavu": "mikveh", "el": "halakh", "gen1-9": "yabashah", "gen1-10": "yam",
    "s6-yeled-akhal-peri": "peri", "s6-zera-baarets": "zera", "s6-hadeshe-tov": "deshe", "lemino": "min",
    "zaro": "zera", "bo": "peri", "oseh": "asah", "s6-ets-oseh-peri": "ets-peri", "s6-zaro-bo": "zera",
    "s6-ish-oseh-lechem": "s3-ish-asah-lechem", "tadshe": "deshe", "mazria": "zera", "vatotse": "gen1-11",
    "gen1-12": "ets-peri", "gen1-13": "shelishi", "st6-2": "ets-peri", "st6-3": "peri", "st6-7": "gen1-5",
    "meorot": "maor", "yamim-d": "yom", "shanah": "shanim", "s7-hashemesh-maor-gadol": "shemesh",
    "s7-hayareach-maor-katon": "yareach", "s7-yamim-veshanim": "shanim", "lehavdil": "vayavdel", "memshelet": "limshol",
    "vehayu": "gen1-14", "gen1-15": "lehair", "shnei": "yeladim", "otam": "kochavim", "s7-hamaor-hagadol-layom": "shemesh",
    "s7-shnei-yeladim": "yeladim", "gen1-17": "vayiten", "gen1-18": "vayavdel", "gen1-19": "revii",
    "st7-3": "yareach", "st7-4": "kochavim", "st7-6": "s3-shemesh-bashamayim",
    "chayah": "nefesh", "kol": "yeladim", "s8-kol-hayeladim": "yeladim", "s8-haof-bashamayim": "of",
    "s8-hatanninim-bayam": "tanninim", "yishretsu": "sherets", "yeofef": "of", "romeset": "sherets", "vayivra": "bara",
    "gen1-21": "tanninim", "lemor": "amar", "urevu": "peru", "yirev": "peru", "s8-peru-urevu": "peru",
    "gen1-22": "umilu", "gen1-23": "chamishi", "st8-3": "of", "st8-4": "dag", "st8-5": "s4-erev-ish-yashav",
    "st8-6": "nefesh", "st8-7": "gen1-5",
    "totse": "gen1-24", "leminah": "min", "s9-hasus-behemah": "sus", "s9-hanachash-al-haadamah": "nachash",
    "gen1-25": "chayat-haarets", "demut": "tselem", "naaseh": "asah", "betsalmenu": "tselem", "kidmutenu": "tselem",
    "veyirdu": "limshol", "s9-naaseh-lechem": "s3-ish-asah-lechem", "zachar": "ish", "nekevah": "ishah",
    "oto": "s3-ish-raah", "lahem": "s3-hu-amar-lo", "redu": "limshol", "vechivshuha": "adamah",
    "s9-ish-amar-lahem": "s3-hu-amar-lo", "s9-av-raah-oto": "s3-ish-raah", "gen1-28": "gen1-26",
    "st9-2": "behemah", "st9-3": "ishah", "st9-4": "akhal", "st9-6": "tselem", "st9-7": "s4-vayar-ki-tov",
    "hinneh": "gen1-29", "natati": "gen1-29", "lakhem": "gen1-29", "yerek": "deshe", "zorea": "zera", "yihyeh": "okhlah",
    "s10-hinneh-lechem": "lechem", "s10-natati-lakhem-lechem": "st10-2", "s10-hapri-leokhlah": "peri",
    "meod": "gen1-31", "shishi": "gen1-31", "vehinneh": "gen1-31", "romes": "remes", "s10-tov-meod": "s4-vayar-ki-tov",
    "s10-habayit-gadol-meod": "bayit", "s10-yom-hashishi": "gen1-31",
    "vaykhulu": "gen2-1", "tsava": "gen2-1", "shevii": "gen2-2", "vayishbot": "shavat", "vaykadesh": "gen2-3",
    "s10-ish-asah-melakhah": "melakhah", "s10-bayom-hashevii-shavat": "shavat",
    "st10-1": "melakhah", "st10-3": "akhal", "st10-4": "lechem", "st10-5": "shavat", "st10-6": "bayit", "st10-7": "gen2-3",
}

src = sys.argv[1]
out = os.path.join(ROOT, "img")
os.makedirs(out, exist_ok=True)
for f in sorted(os.listdir(src)):
    if f.endswith(".png"):
        im = Image.open(os.path.join(src, f)).convert("RGB").resize((512, 512), Image.LANCZOS)
        im.save(os.path.join(out, f[:-4] + ".webp"), "WEBP", quality=80, method=6)
have = {f[:-5] for f in os.listdir(out) if f.endswith(".webp")}

path = os.path.join(ROOT, "data", "lessons.js")
text = open(path, encoding="utf-8").read()
missing = []
def add(m):
    line, item_id = m.group(0), m.group(1)
    name = ALIAS.get(item_id, item_id)
    line = re.sub(r', img: "[^"]*"', "", line)
    if name not in have:
        missing.append(item_id)
        return line
    return line.replace(f'id: "{item_id}",', f'id: "{item_id}", img: "img/{name}.webp",', 1)
text = re.sub(r'\{ id: "([^"]+)",[^\n]*\}', add, text)
open(path, "w", encoding="utf-8").write(text)
print(f"{len(have)} pictures in img/; items without a picture: {missing or 'none'}")
