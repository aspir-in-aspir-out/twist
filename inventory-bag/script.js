const MAX_ITEMS = 8;

const ITEMS = [
  { id: "gloss", emoji: "💄", name: "ליפ גלוס ורוד", desc: "לתיקוני איפור באמצע הריקודים", group: "חובה לכל מסיבה", hi: "יש! הליפ גלוס בתיק 💋" },
  { id: "phone", emoji: "📱", name: "טלפון", desc: "לסלפי, לסטוריז ולמצוא את החברות", group: "חובה לכל מסיבה", hi: "יש! הטלפון בתיק 📸" },
  { id: "power", emoji: "🔋", name: "מטען נייד", desc: "כי אסור שהסוללה תמות באמצע הלילה", group: "חובה לכל מסיבה", hi: "יש! הפאוורבנק בתיק 🔋" },
  { id: "keys", emoji: "🔑", name: "מפתחות הבית", desc: "כדי שיהיה איך להיכנס הביתה", group: "חובה לכל מסיבה", hi: "יש! המפתחות בתיק 🔑" },
  { id: "wallet", emoji: "💳", name: "ארנק קטן", desc: "לשתייה ולמונית הביתה", group: "חובה לכל מסיבה", hi: "יש! הארנק בתיק 💳" },
  { id: "id", emoji: "🪪", name: "תעודת זהות", desc: "למקרה שבודקים גיל בכניסה", group: "חובה לכל מסיבה", hi: "יש! תעודת הזהות בתיק 🪪" },
  { id: "mirror", emoji: "🪞", name: "מראה קטנה", desc: "לבדוק שהכול מושלם", group: "ליופי ולטיפוח", hi: "יש! המראה בתיק 🪞" },
  { id: "perfume", emoji: "🌸", name: "בושם בבקבוק קטן", desc: "להתרענן לקראת סוף הערב", group: "ליופי ולטיפוח", hi: "יש! הבושם בתיק 🌸" },
  { id: "clip", emoji: "🎀", name: "גומייה לשיער", desc: "לרגע שבו כבר חם מדי", group: "ליופי ולטיפוח", hi: "יש! הגומייה בתיק 🎀" },
  { id: "glitter", emoji: "✨", name: "גליטר לפנים", desc: "נגיעת ברבי מנצנצת", group: "ליופי ולטיפוח", hi: "יש! הגליטר בתיק ✨" },
  { id: "bandaid", emoji: "🩹", name: "פלסטרים", desc: "לנעלי עקב חדשות שמשפשפות", group: "הצלות קטנות", hi: "יש! הפלסטרים בתיק 🩹" },
  { id: "wipes", emoji: "🧻", name: "מגבונים לחים", desc: "לנקות כתמים מהר", group: "הצלות קטנות", hi: "יש! המגבונים בתיק 🧻" },
  { id: "mints", emoji: "🍬", name: "סוכריות מנטה", desc: "לנשימה רעננה", group: "הצלות קטנות", hi: "יש! הסוכריות בתיק 🍬" }
];

const GROUPS = ["חובה לכל מסיבה", "ליופי ולטיפוח", "הצלות קטנות"];

const state = {
  bag: [],
  message: "התיק עוד ריק... בואי נארוז יחד 👛",
  justAdded: null,
  shake: false
};

const availableEl = document.querySelector("#available");
const bagEl = document.querySelector("#bag");
const countEl = document.querySelector("#count");
const messageEl = document.querySelector("#message");
const pearlsEl = document.querySelector("#pearls");
const statusEl = document.querySelector(".status");

/** מוצא חפץ לפי המזהה שלו */
function findItem(id) {
  return ITEMS.find((item) => item.id === id);
}

/** ניסוח המונה לפי כמה חפצים כבר בתיק */
function countLabel(count) {
  if (count === 0) return "0 חפצים בתיק";
  if (count === 1) return "חפץ אחד בתיק, רק מתחילות!";
  if (count < MAX_ITEMS) return `${count} חפצים בתיק, כמעט מוכנה לצאת!`;
  return "8 חפצים בתיק, התיק מוכן!";
}

/** מעביר חפץ מהשידה אל התיק, או מודיע שהתיק מלא */
function addToBag(id) {
  if (state.bag.includes(id)) return;

  if (state.bag.length >= MAX_ITEMS) {
    state.message = "אופס! התיק מלא, ברבי צריכה לבחור 💅";
    state.shake = true;
    state.justAdded = null;
    render();
    return;
  }

  state.bag.push(id);
  state.justAdded = id;
  state.shake = false;
  state.message = state.bag.length === MAX_ITEMS
    ? "התיק מוכן! ברבי יכולה לצאת 💖"
    : findItem(id).hi;
  render();
}

/** מחזיר חפץ מהתיק אל השידה כדי שאפשר להחליף */
function removeFromBag(id) {
  const item = findItem(id);
  state.bag = state.bag.filter((packedId) => packedId !== id);
  state.justAdded = null;
  state.shake = false;
  state.message = state.bag.length === 0
    ? "התיק שוב ריק. בואי נבחר מחדש 👛"
    : `החזרתי את ${item.name} לשידה ✨`;
  render();
}

/** מצייר את השידה, את התיק ואת שורת החיווי */
function render() {
  const packed = new Set(state.bag);

  availableEl.replaceChildren();
  GROUPS.forEach((groupName) => {
    const groupItems = ITEMS.filter((item) => item.group === groupName && !packed.has(item.id));
    const group = document.createElement("div");
    group.className = "group";

    const title = document.createElement("h3");
    title.textContent = groupName;
    group.append(title);

    const cards = document.createElement("div");
    cards.className = "cards";

    if (groupItems.length === 0) {
      const empty = document.createElement("p");
      empty.className = "bag-note";
      empty.textContent = "הכול מהקבוצה הזו כבר בתיק";
      cards.append(empty);
    }

    groupItems.forEach((item) => {
      cards.append(createCard(item, false));
    });

    group.append(cards);
    availableEl.append(group);
  });

  bagEl.replaceChildren();
  bagEl.classList.toggle("empty", state.bag.length === 0);
  if (state.bag.length === 0) {
    bagEl.textContent = "התיק מחכה לחפץ הראשון 💖";
  } else {
    state.bag.forEach((id) => {
      bagEl.append(createCard(findItem(id), true));
    });
  }

  countEl.textContent = countLabel(state.bag.length);
  messageEl.textContent = state.message;
  statusEl.classList.toggle("ready", state.bag.length === MAX_ITEMS);
  statusEl.classList.toggle("full-shake", state.shake);

  pearlsEl.replaceChildren();
  for (let i = 0; i < MAX_ITEMS; i += 1) {
    const pearl = document.createElement("span");
    pearl.className = i < state.bag.length ? "pearl filled" : "pearl";
    pearlsEl.append(pearl);
  }
}

/** בונה כפתור לחפץ: על השידה הוא נכנס לתיק, ובתיק הוא יוצא */
function createCard(item, inBag) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = inBag ? "packed" : "card";
  if (inBag && item.id === state.justAdded) button.classList.add("just-added");
  button.innerHTML = `<span class="emoji">${item.emoji}</span><span class="name">${item.name}</span><span class="desc">${item.desc}</span>`;
  button.addEventListener("click", () => {
    if (inBag) removeFromBag(item.id);
    else addToBag(item.id);
  });
  return button;
}

render();
