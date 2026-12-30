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
window.Script18 = function(triggerObject)
{
  window.top.close();
}

window.Script19 = function(triggerObject)
{
  window.top.close();
}

window.Script20 = function(triggerObject)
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

window.Script21 = function(triggerObject)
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

window.Script22 = function(triggerObject)
{
  window.top.close();
}

window.Script23 = function(triggerObject)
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

window.Script24 = function(triggerObject)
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

window.Script25 = function(triggerObject)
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

window.Script26 = function(triggerObject)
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

};
