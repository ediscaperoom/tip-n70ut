window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script71 = function(triggerObject)
{
  window.top.close();
}

window.Script72 = function(triggerObject)
{
  window.top.close();
}

window.Script73 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script74 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script75 = function(triggerObject)
{
  window.top.close();
}

window.Script76 = function(triggerObject)
{
  const lastDropped = String(getVar('LastDroppedCard') || '').replace(/"/g, '').trim();
const slots = {
  slotExecutive: object('5w6WdF2TS23'),
  slotDivHead:   object('6n7zerqOMV1'),
  slotTeamLead:  object('644Vs7n3nsm'),
  slotFrontline: object('6pCnvlGcfIT')
};

const cards = {
  recruitment:       object('5mTryJTcuho'),
  mentorship:        object('5o6ViKZNvV3'),
  resourcingSupport: object('6NAcyzczBuH'),
  liaison:           object('6D8E4jLk6De'),
  ediTraining:       object('6jcONz6jfzV'),
  leadershipRetreat: object('5WoLR2YBSNu')
};

const gauges = {
  gaugeExecutive: object('5oc80qqJzyy'),
  gaugeDivHead:   object('6Rz6jGjLJp5'),
  gaugeTeamLead:  object('5trxjpBcXdi'),
  gaugeFrontline: object('5ldXyqAO6uP')
};

// Hardcoded home positions — read these off each card's actual
// X/Y in the Size and Position panel and paste the real numbers in.
const cardHome = {
  recruitment:       { x: 30, y: 311 },
  mentorship:        { x: 242, y: 311 },
  resourcingSupport: { x: 30, y: 420 },
  liaison:           { x: 242, y: 523 },
  ediTraining:       { x: 30, y: 523 },
  leadershipRetreat: { x: 242, y: 420 }
};

const base = {
  gaugeExecutive: 1,
  gaugeDivHead: 2,
  gaugeTeamLead: 2,
  gaugeFrontline: 3
};

const thresholds = {
  gaugeExecutive: 8,
  gaugeDivHead: 8,
  gaugeTeamLead: 8,
  gaugeFrontline: 8
};

// effects[cardName].generic[slotName] / effects[cardName].upgraded[slotName]
// Cards with no "upgraded" table (Recruitment, Mentorship, Leadership Retreat)
// simply have no .upgraded key — the lookup below falls back to generic for them.
const effects = {
  recruitment: {
    generic: {
      slotExecutive: { gaugeExecutive: 2, gaugeDivHead: 0, gaugeTeamLead: 0, gaugeFrontline: 0 },
      slotDivHead:   { gaugeExecutive: 1, gaugeDivHead: 2, gaugeTeamLead: 0, gaugeFrontline: 0 },
      slotTeamLead:  { gaugeExecutive: 0, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 1, gaugeFrontline: 1 }
    }
  },
  mentorship: {
    generic: {
      slotExecutive: { gaugeExecutive: 3, gaugeDivHead: 2, gaugeTeamLead: 1, gaugeFrontline: 1 },
      slotDivHead:   { gaugeExecutive: 2, gaugeDivHead: 3, gaugeTeamLead: 2, gaugeFrontline: 1 },
      slotTeamLead:  { gaugeExecutive: 1, gaugeDivHead: 1, gaugeTeamLead: 2, gaugeFrontline: 2 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 1, gaugeFrontline: 2 }
    }
  },
  resourcingSupport: {
    generic: {
      slotExecutive: { gaugeExecutive: 1,  gaugeDivHead: -1, gaugeTeamLead: -1, gaugeFrontline: -1 },
      slotDivHead:   { gaugeExecutive: 1,  gaugeDivHead: 1,  gaugeTeamLead: -1, gaugeFrontline: -1 },
      slotTeamLead:  { gaugeExecutive: -1, gaugeDivHead: 1,  gaugeTeamLead: 2,  gaugeFrontline: -1 },
      slotFrontline: { gaugeExecutive: -1, gaugeDivHead: 0,  gaugeTeamLead: 1,  gaugeFrontline: 3 }
    },
    upgraded: {
      slotExecutive: { gaugeExecutive: 1,  gaugeDivHead: -1, gaugeTeamLead: -1, gaugeFrontline: -1 },
      slotDivHead:   { gaugeExecutive: 1,  gaugeDivHead: 1,  gaugeTeamLead: -1, gaugeFrontline: -1 },
      slotTeamLead:  { gaugeExecutive: 0,  gaugeDivHead: 1,  gaugeTeamLead: 3,  gaugeFrontline: -1 },
      slotFrontline: { gaugeExecutive: 0,  gaugeDivHead: 0,  gaugeTeamLead: 2,  gaugeFrontline: 3 }
    }
  },
  liaison: {
    generic: {
      slotExecutive: { gaugeExecutive: 3, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotDivHead:   { gaugeExecutive: 0, gaugeDivHead: 2, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotTeamLead:  { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 1, gaugeFrontline: 1 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 0, gaugeFrontline: 1 }
    },
    upgraded: {
      slotExecutive: { gaugeExecutive: 5, gaugeDivHead: 2, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotDivHead:   { gaugeExecutive: 0, gaugeDivHead: 3, gaugeTeamLead: 2, gaugeFrontline: 0 },
      slotTeamLead:  { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 1, gaugeFrontline: 1 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: 0, gaugeTeamLead: 0, gaugeFrontline: 1 }
    }
  },
  ediTraining: {
    generic: {
      slotExecutive: { gaugeExecutive: 2, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotDivHead:   { gaugeExecutive: 1, gaugeDivHead: 2, gaugeTeamLead: 1, gaugeFrontline: 0 },
      slotTeamLead:  { gaugeExecutive: 0, gaugeDivHead: 1, gaugeTeamLead: 2, gaugeFrontline: 1 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 2 }
    },
    upgraded: {
      slotExecutive: { gaugeExecutive: 2, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 1 },
      slotDivHead:   { gaugeExecutive: 1, gaugeDivHead: 2, gaugeTeamLead: 1, gaugeFrontline: 1 },
      slotTeamLead:  { gaugeExecutive: 2, gaugeDivHead: 2, gaugeTeamLead: 3, gaugeFrontline: 1 },
      slotFrontline: { gaugeExecutive: 1, gaugeDivHead: 1, gaugeTeamLead: 1, gaugeFrontline: 2 }
    }
  },
  leadershipRetreat: {
    generic: {
      slotExecutive: { gaugeExecutive: 5, gaugeDivHead: 0,  gaugeTeamLead: -2, gaugeFrontline: -3 },
      slotDivHead:   { gaugeExecutive: 0, gaugeDivHead: 4,  gaugeTeamLead: -1, gaugeFrontline: -3 },
      slotTeamLead:  { gaugeExecutive: 0, gaugeDivHead: 0,  gaugeTeamLead: 3,  gaugeFrontline: -3 },
      slotFrontline: { gaugeExecutive: 0, gaugeDivHead: -1, gaugeTeamLead: -1, gaugeFrontline: 2 }
    }
  }
};

function overlapArea(a, b) {
  const left = Math.max(a.x, b.x);
  const right = Math.min(a.x + a.width, b.x + b.width);
  const top = Math.max(a.y, b.y);
  const bottom = Math.min(a.y + a.height, b.y + b.height);
  return Math.max(0, right - left) * Math.max(0, bottom - top);
}

function getCardSlot(card) {
  let bestName = null;
  let bestArea = 0;
  for (const name of Object.keys(slots)) {
    const area = overlapArea(card, slots[name]);
    if (area > bestArea) {
      bestArea = area;
      bestName = name;
    }
  }
  return bestName; // null if not meaningfully overlapping any real slot
}

// NEW — conflict resolution, goes here, before the totals loop:
const rawSlots = {};
for (const cardName of Object.keys(cards)) {
  rawSlots[cardName] = getCardSlot(cards[cardName]);
}

const resolvedSlots = { ...rawSlots };

for (const slotName of Object.keys(slots)) {
  const occupants = Object.keys(cards).filter((c) => resolvedSlots[c] === slotName);
  if (occupants.length > 1) {
    occupants.forEach((c) => {
      if (c !== lastDropped) {
        resolvedSlots[c] = null;
        cards[c].x = cardHome[c].x;
        cards[c].y = cardHome[c].y;
      }
    });
  }
}

const droppedSlot = resolvedSlots[lastDropped];
if (droppedSlot) {
  const n = Number(getVar('count_stratplace')) || 0;
  setVar('count_stratplace', n + 1);
}

const totals = {
  gaugeExecutive: base.gaugeExecutive,
  gaugeDivHead: base.gaugeDivHead,
  gaugeTeamLead: base.gaugeTeamLead,
  gaugeFrontline: base.gaugeFrontline
};

for (const cardName of Object.keys(cards)) {
  const slotName = resolvedSlots[cardName];   // <-- changed from getCardSlot(cards[cardName])

  if (!slotName) {
    cards[cardName].x = cardHome[cardName].x;
    cards[cardName].y = cardHome[cardName].y;
    continue;
  }

  const cardEffects = effects[cardName];
  const isUpgraded = cards[cardName].state === 'Upgraded';
  const table = (isUpgraded && cardEffects.upgraded) ? cardEffects.upgraded : cardEffects.generic;

  const e = table[slotName];
  totals.gaugeExecutive += e.gaugeExecutive;
  totals.gaugeDivHead += e.gaugeDivHead;
  totals.gaugeTeamLead += e.gaugeTeamLead;
  totals.gaugeFrontline += e.gaugeFrontline;
}

function clamp(v) {
  return Math.max(0, Math.min(10, v));
}

totals.gaugeExecutive = clamp(totals.gaugeExecutive);
totals.gaugeDivHead = clamp(totals.gaugeDivHead);
totals.gaugeTeamLead = clamp(totals.gaugeTeamLead);
totals.gaugeFrontline = clamp(totals.gaugeFrontline);

const allThresholdsMet =
  totals.gaugeExecutive >= thresholds.gaugeExecutive &&
  totals.gaugeDivHead >= thresholds.gaugeDivHead &&
  totals.gaugeTeamLead >= thresholds.gaugeTeamLead &&
  totals.gaugeFrontline >= thresholds.gaugeFrontline;

setVar('PZLpipe_solved', allThresholdsMet);

function setGauge(g, v) {
  g.state = v === 0 ? 'Normal' : 'fill_' + v;
}

setGauge(gauges.gaugeExecutive, totals.gaugeExecutive);
setGauge(gauges.gaugeDivHead, totals.gaugeDivHead);
setGauge(gauges.gaugeTeamLead, totals.gaugeTeamLead);
setGauge(gauges.gaugeFrontline, totals.gaugeFrontline);
}

window.Script77 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script78 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script79 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script80 = function(triggerObject)
{
  let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch2's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}

// Convert milliseconds into total seconds
var totalSeconds = Math.floor(adjustedMs / 1000);

// Only do any real work when the whole-second value has changed
if (totalSeconds !== player.GetVar("time_sec")) {
  player.SetVar("time_sec", totalSeconds);//Update time_sec

// Calculate minutes and remaining seconds
var minutes = Math.floor(totalSeconds / 60);
var seconds = totalSeconds % 60;

// Pad single digits with a leading zero (e.g., "5" becomes "05")
var displayMinutes = String(minutes).padStart(2, '0');
var displaySeconds = String(seconds).padStart(2, '0');

// Combine into MM:SS format
var timeString = displayMinutes + ":" + displaySeconds;

// Send the formatted string back to Storyline
player.SetVar("clock_display", timeString);
}
}

window.Script81 = function(triggerObject)
{
  const MS_PER_DAY = 2000;   // 1 virtual day per real second — tune to taste
const MAX_DAYS = 999;       // about a month and a half

const elapsed = getVar('milisec_elapsed');
let day = Math.floor(elapsed / MS_PER_DAY);

if (day > MAX_DAYS) day = MAX_DAYS;
if (day < 0) day = 0;

setVar('Day_Count', day);
}

window.Script82 = function(triggerObject)
{
  //COUNT DAYS
let player = GetPlayer();

// Get the raw millisecond count from Storyline
var rawMs = player.GetVar("milisec_elapsed");

// Get the offset captured when Chapter 1's timer should have started
var offsetMs = player.GetVar("milisec_offset");

// Subtract the offset so elapsed time is relative to Ch1's actual start
var adjustedMs = rawMs - offsetMs;

// Guard against negative values (e.g., if this runs before offset is set)
if (adjustedMs < 0) {
  adjustedMs = 0;
}
const MS_PER_DAY = 2000;   // 1000 = 1 virtual day per real second — tune to taste
const MAX_DAYS = 999;       // about a month and a half

let day = Math.floor(adjustedMs / MS_PER_DAY);

if (day > MAX_DAYS) day = MAX_DAYS;
if (day < 0) day = 0;

player.SetVar("Day_Count", day);
}

window.Script83 = function(triggerObject)
{
  //RECALCULATE SLIDER VALUES
// Dial values (0–4), read from their bound Storyline variables
const dial1Value = getVar('Dial1');
const dial2Value = getVar('Dial2');
const dial3Value = getVar('Dial3');

// Slider (bar) objects — used only for setting fill-pattern state,
// never for reading/writing position directly.
const sliderObjects = {
  slider1: object('5sWVOBC4O7r'),
  slider2: object('6EAk7Z9o7Ug'),
  slider3: object('6DezuO8nW0j'),
  slider4: object('6Z9Fi6WI3LF'),
  slider5: object('6GIpqLwgHZg')
};

// Dial 1 — absolute base shape per position (0–4). Fill in your real target values.
const dial1Base = {
  0: [4, 4, 4, 4, 4],
  1: [2, 9, 2, 7, 3],
  2: [8, 3, 2, 5, 6],
  3: [6, 4, 8, 2, 5],//solution
  4: [4, 8, 6, 4, 2]
};

// Dial 2 — adjustment added on top of Dial 1's base, per position (0–4).
const dial2Adjust = {
  0: [0, 0, 0, 0, 0],
  1: [0, 0, 0, 0, 0],
  2: [0, 0, 0, 0, 0],
  3: [0, 0, 0, 0, 0],
  4: [0, 0, 0, 0, 0]
};

// Dial 3 — fill-pattern state per bar, per position (0–4).
// Index order matches slider1..slider5. 'normal' replaces what was 'fill1'.
const dial3Fill = {
  0: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  1: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  2: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  3: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  4: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
};

function clamp(v) {
  return Math.max(0, Math.min(11, v));
}

const base = dial1Base[dial1Value];
const adjust = dial2Adjust[dial2Value];

const targets = base.map((val, i) => clamp(val + adjust[i]));

setVar('Slider1', targets[0]);
setVar('Slider2', targets[1]);
setVar('Slider3', targets[2]);
setVar('Slider4', targets[3]);
setVar('Slider5', targets[4]);

const fillPattern = dial3Fill[dial3Value];

sliderObjects.slider1.state = fillPattern[0];
sliderObjects.slider2.state = fillPattern[1];
sliderObjects.slider3.state = fillPattern[2];
sliderObjects.slider4.state = fillPattern[3];
sliderObjects.slider5.state = fillPattern[4];
}

window.Script84 = function(triggerObject)
{
  // Dial values (0–4), read from their bound Storyline variables
const dial1Value = getVar('Dial1');
const dial2Value = getVar('Dial2');
const dial3Value = getVar('Dial3');

// Slider (bar) objects — used only for setting fill-pattern state,
// never for reading/writing position directly.
const sliderObjects = {
  slider1: object('6nEtraZS6Qs'),
  slider2: object('6XEHoTvVMW3'),
  slider3: object('6XXirWKO3wY'),
  slider4: object('6gF3amXDive'),
  slider5: object('61S9LvXaxoT')
};

// Dial 1 — absolute base shape per position (0–4). Fill in your real target values.
const dial1Base = {
  0: [9, 5, 7, 8, 6],//correct
  1: [4, 2, 5, 6, 8],
  2: [4, 4, 4, 4, 4],
  3: [2, 5, 4, 3, 6],
  4: [1, 2, 6, 4, 3]
};

// Dial 2 — adjustment added on top of Dial 1's base, per position (0–4).
const dial2Adjust = {
  0: [-2, -2, -2, -2, -2],//correct
  1: [-1, -1, -1, -1, -1],
  2: [0, 0, 0, 0, 0],
  3: [1, 1, 1, 1, 1],
  4: [2, 2, 2, 2, 2]
};

// Dial 3 — fill-pattern state per bar, per position (0–4).
// Index order matches slider1..slider5. 'normal' replaces what was 'fill1'.
const dial3Fill = {
  0: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  1: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  2: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  3: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  4: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
};

function clamp(v) {
  return Math.max(0, Math.min(11, v));
}

const base = dial1Base[dial1Value];
const adjust = dial2Adjust[dial2Value];

const targets = base.map((val, i) => clamp(val + adjust[i]));

setVar('Slider1', targets[0]);
setVar('Slider2', targets[1]);
setVar('Slider3', targets[2]);
setVar('Slider4', targets[3]);
setVar('Slider5', targets[4]);

const fillPattern = dial3Fill[dial3Value];

sliderObjects.slider1.state = fillPattern[0];
sliderObjects.slider2.state = fillPattern[1];
sliderObjects.slider3.state = fillPattern[2];
sliderObjects.slider4.state = fillPattern[3];
sliderObjects.slider5.state = fillPattern[4];
}

window.Script85 = function(triggerObject)
{
  // Dial values (0–4), read from their bound Storyline variables
const dial1Value = getVar('Dial1');
const dial2Value = getVar('Dial2');
const dial3Value = getVar('Dial3');

// Slider (bar) objects — used only for setting fill-pattern state,
// never for reading/writing position directly.
const sliderObjects = {
  slider1: object('5sWVOBC4O7r'),
  slider2: object('6EAk7Z9o7Ug'),
  slider3: object('6DezuO8nW0j'),
  slider4: object('6Z9Fi6WI3LF'),
  slider5: object('6GIpqLwgHZg')
};

// Dial 1 — absolute base shape per position (0–4). Fill in your real target values.
const dial1Base = {
  0: [2, 5, 7, 6, 5],
  1: [6, 3, 8, 9, 8],
  2: [5, 6, 1, 3, 5],//correct: 6, 7, 2, 4, 6 each plus 1
  3: [6, 4, 1, 3, 5],
  4: [4, 4, 4, 4, 4]
};

// Dial 2 — adjustment added on top of Dial 1's base, per position (0–4).
const dial2Adjust = {
  0: [-2, -2, -2, -2, -2],
  1: [-1, -1, -1, -1, -1],
  2: [0, 0, 0, 0, 0],
  3: [1, 1, 1, 1, 1],//correct
  4: [2, 2, 2, 2, 2]
};

// Dial 3 — fill-pattern state per bar, per position (0–4).
// Index order matches slider1..slider5. 'normal' replaces what was 'fill1'.
const dial3Fill = {
  0: ['Normal', 'Normal', 'Normal', 'Normal', 'Normal'],
  1: ['fill2', 'fill2', 'fill2', 'Normal', 'fill4'],
  2: ['fill4', 'Normal', 'fill5', 'Normal', 'fill3'],
  3: ['fill5', 'fill2', 'Normal', 'fill3', 'fill4'],
  4: ['fill5', 'fill2', 'fill3', 'Normal', 'fill4']
};

function clamp(v) {
  return Math.max(0, Math.min(11, v));
}

const base = dial1Base[dial1Value];
const adjust = dial2Adjust[dial2Value];

const targets = base.map((val, i) => clamp(val + adjust[i]));

setVar('Slider1', targets[0]);
setVar('Slider2', targets[1]);
setVar('Slider3', targets[2]);
setVar('Slider4', targets[3]);
setVar('Slider5', targets[4]);

const fillPattern = dial3Fill[dial3Value];

sliderObjects.slider1.state = fillPattern[0];
sliderObjects.slider2.state = fillPattern[1];
sliderObjects.slider3.state = fillPattern[2];
sliderObjects.slider4.state = fillPattern[3];
sliderObjects.slider5.state = fillPattern[4];
}

};
