const events = [
  { id: 1, title: "Era Istrefi - Live", category: "concert", venue: "Pallati i Rinisë", day: "Tue", time: "9 PM", price: 18, people: 612, left: 24, x: 45, y: 38, img: "images/event-era-istrefi.jpg", friends: ["Dren","Vesa","Genc"],
    about: "Era Istrefi comes home for one big night with her biggest songs. A local DJ opens at 8 PM." },
  { id: 2, title: "Sunset Spritz Social", category: "food", venue: "Grand Hotel Prishtina", day: "Tue", time: "5:30 PM", price: 0, people: 312, left: 4, x: 70, y: 20, img: "images/event-sunset-spritz.jpg", friends: ["Arta","Dren"],
    about: "Half price spritz and small plates on the terrace while the city lights come on. Blankets are provided." },
  { id: 3, title: "Cocktail Night at Dit' e Nat'", category: "food", venue: "Dit' e Nat'", day: "Tue", time: "8 PM", price: 12, people: 406, left: 2, x: 60, y: 63, img: "images/event-cocktail-night.jpg", friends: ["Leart"],
    about: "Seven cocktails, seven bartenders, one candle-lit room. Live trio from 10 PM." },
  { id: 4, title: "Study & Coffee Late", category: "cafe", venue: "Soma Book Station", day: "Mon", time: "7 PM", price: 0, people: 87, left: 14, x: 42, y: 84, img: "images/event-study-coffee.jpg", friends: ["Genc"],
    about: "Soma stays open late for exam season: a quiet floor upstairs, lo-fi music downstairs and coffee until 11." },
  { id: 5, title: "Jazz Night at Kinema Armata", category: "concert", venue: "Kinema Armata", day: "Wed", time: "10 PM", price: 15, people: 297, left: 3, x: 33, y: 12, img: "images/event-jazz-night.jpg", friends: ["Nora","Arta"],
    about: "Smoky jazz standards and new songs from a local quartet, in a small room with a candle on every table." },
  { id: 6, title: "Slow Morning Coffee Club", category: "cafe", venue: "Dukagjini Café", day: "Wed", time: "9 AM", price: 0, people: 96, left: 9, x: 18, y: 27, img: "images/event-coffee-club.jpg", friends: ["Nora"],
    about: "Phones down, coffee up. A quiet morning with a different coffee every week and fresh pastries from next door." },
  { id: 7, title: "Chef's Table: Kosovo Flavors", category: "food", venue: "Liburnia", day: "Wed", time: "7:30 PM", price: 55, people: 221, left: 6, x: 23, y: 68, img: "images/event-chefs-table.jpg", friends: ["Arta","Nora"],
    about: "Seven courses of traditional Kosovo food like flija, tavë kosi and fresh pite, cooked in front of you at a twelve-seat table." },
  { id: 8, title: "Dhurata Dora - Live", category: "concert", venue: "Pallati i Rinisë", day: "Thu", time: "8 PM", price: 25, people: 388, left: 56, x: 45, y: 38, img: "images/event-dhurata-dora.jpg", friends: ["Nora","Blend"],
    about: "Dhurata Dora plays her biggest songs with a full band and a big light show." },
  { id: 9, title: "Rooftop Sessions: Noizy DJ Set", category: "nightlife", venue: "Grand Hotel Prishtina", day: "Fri", time: "9 PM", price: 12, people: 845, left: 38, x: 70, y: 20, img: "images/event-rooftop-dj.jpg", friends: ["Vesa","Blend"],
    about: "House and club hits high above the city. A five hour set under the heaters." },
  { id: 10, title: "Techno Night till 6", category: "nightlife", venue: "Klubi Arbëria", day: "Fri", time: "11 PM", price: 15, people: 1204, left: 61, x: 79, y: 85, img: "images/event-techno-night.jpg", friends: ["Vesa","Blend","Genc","Leart"],
    about: "Seven hours, two rooms, one huge sound system. No photos on the dance floor." },
  { id: 11, title: "Big Plant Swap", category: "cafe", venue: "Dukagjini Café", day: "Sat", time: "11 AM", price: 0, people: 129, left: null, x: 18, y: 27, img: "images/event-plant-swap.jpg", friends: ["Genc"],
    about: "Bring a cutting, take a cutting. Plant tips, repotting help and macchiatos all afternoon." },
  { id: 12, title: "Ledri Vula - Live", category: "concert", venue: "Pallati i Rinisë", day: "Sat", time: "8:30 PM", price: 16, people: 431, left: 12, x: 45, y: 38, img: "images/event-ledri-vula.jpg", friends: ["Genc"],
    about: "Ledri Vula plays his biggest songs with a live band. Doors open at 7:30 PM." },
  { id: 13, title: "Mc Kresha Party Night", category: "nightlife", venue: "Klubi Arbëria", day: "Sat", time: "10 PM", price: 10, people: 538, left: 44, x: 79, y: 85, img: "images/event-mc-kresha.jpg", friends: ["Arta"],
    about: "Mc Kresha plays all the big songs until late. Dress up, sing along and stay for the after party." },
  { id: 14, title: "Late-Night Qebapa Bar", category: "food", venue: "Liburnia", day: "Sat", time: "10 PM", price: 14, people: 263, left: 11, x: 23, y: 68, img: "images/event-qebapa-bar.jpg", friends: ["Dren"],
    about: "After 10 PM the kitchen turns into a grill bar: qebapa, pleskavica and one very good baklava." },
  { id: 15, title: "Sunny Hill Winter Party", category: "nightlife", venue: "Sheshi Nëna Terezë", day: "Sun", time: "6 PM", price: 0, people: 692, left: null, x: 79, y: 52, img: "images/event-winter-party.jpg", friends: ["Vesa","Leart","Nora"],
    about: "Mother Teresa Square full of lights, food stands, hot chocolate and live music all evening." },
  { id: 16, title: "Sunday Lunch + Live Music", category: "food", venue: "Dit' e Nat'", day: "Sun", time: "12 PM", price: 22, people: 205, left: 8, x: 60, y: 63, img: "images/event-sunday-lunch.jpg", friends: ["Dren"],
    about: "A long Sunday lunch with traditional food, bottomless coffee and a live singer working the room." }
];

const friendPics = {
  Arta: "images/person-arta.jpg",
  Dren: "images/person-dren.jpg",
  Leart: "images/person-leart.jpg",
  Vesa: "images/person-vesa.jpg",
  Blend: "images/person-blend.jpg",
  Nora: "images/person-nora.jpg",
  Genc: "images/person-genc.jpg"
};

const categoryNames = {
  food: "Food & Drink",
  nightlife: "Nightlife",
  cafe: "Café",
  concert: "Concert"
};

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const fullDayNames = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };

function todayName() {
  const n = new Date().getDay();
  return dayNames[(n + 6) % 7];
}

function whenText(ev) {
  if (ev.day === todayName()) return "Tonight, " + ev.time;
  return fullDayNames[ev.day] + ", " + ev.time;
}

function plural(n) {
  return n === 1 ? "1 plan" : n + " plans";
}

function priceText(price) {
  if (price === 0) return "Free";
  return "€" + price;
}

function spotsHTML(ev) {
  if (ev.left === null) return '<span class="spots free">Free · no limit</span>';
  if (ev.left <= 5) return '<span class="spots low">Only ' + ev.left + " left</span>";
  return '<span class="spots">' + ev.left + " spots left</span>";
}

function friendsHTML(names) {
  let html = "";
  for (let i = 0; i < names.length && i < 3; i++) {
    html += '<img src="' + friendPics[names[i]] + '" alt="' + names[i] + '">';
  }
  return html;
}

const pastEvents = [
  { title: "Neon Rave Night", venue: "Klubi Arbëria", date: "Dec 10", tier: "General", qty: 2, total: 30, img: "images/event-neon-rave.jpg" },
  { title: "Jazz Supper by Candlelight", venue: "Kinema Armata", date: "Dec 6", tier: "Table Seat", qty: 2, total: 56, img: "images/event-jazz-supper.jpg" },
  { title: "Latte Art Battle", venue: "Soma Book Station", date: "Dec 3", tier: "Free entry", qty: 1, total: 0, img: "images/event-latte-art.jpg" },
  { title: "Long Table Dinner", venue: "Liburnia", date: "Nov 25", tier: "Table for 4", qty: 1, total: 180, img: "images/event-sunday-lunch.jpg" }
];

const startTickets = [
  { code: "TN-204816", title: "Rooftop Sessions: Noizy DJ Set", venue: "Grand Hotel Prishtina", day: "Fri", time: "9 PM", tier: "VIP", qty: 2, total: 64, name: "Ardit Krasniqi", img: "images/event-rooftop-dj.jpg" },
  { code: "TN-558213", title: "Techno Night till 6", venue: "Klubi Arbëria", day: "Fri", time: "11 PM", tier: "General", qty: 3, total: 45, name: "Ardit Krasniqi", img: "images/event-techno-night.jpg" }
];

function barcodeHTML(code) {
  const digits = code.replace(/\D/g, "") + "0731942586";
  let bars = "";
  for (let i = 0; i < 80; i++) {
    const n = Number(digits[i % digits.length]);
    const width = (n % 3) + 1;
    const gap = ((n + i) % 2) + 1;
    bars += '<span style="width:' + width + "px;margin-right:" + gap + 'px"></span>';
  }
  return '<div class="barcode">' + bars + "</div>";
}

function ticketHTML(t) {
  return `
    <div class="ticket">
      <div class="ticket-top">
        <img src="${t.img}" alt="">
        <span class="ticket-qty">ADMIT ${t.qty}</span>
        <h3>${t.title}</h3>
      </div>
      <div class="ticket-details">
        <div><small>Date</small><b>${fullDayNames[t.day]}</b></div>
        <div><small>Time</small><b>${t.time}</b></div>
        <div><small>Venue</small><b>${t.venue}</b></div>
        <div><small>Name</small><b>${t.name}</b></div>
        <div><small>Ticket</small><b>${t.tier}</b></div>
        <div><small>Paid</small><b>${priceText(t.total)}</b></div>
      </div>
      <div class="ticket-bottom">
        ${barcodeHTML(t.code)}
        <p class="ticket-code">TICKET ID · ${t.code}</p>
      </div>
    </div>`;
}

function getTickets() {
  const saved = JSON.parse(localStorage.getItem("tickets")) || [];
  return startTickets.concat(saved);
}
