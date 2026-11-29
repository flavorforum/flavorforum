/*
  Flavor Forum: alternate meeting room.

  The main room is the Daily room on room.html. Some participants (for example
  in Russia) cannot reach Daily, so the site also shows a link to an alternate
  room on Yandex Telemost, which opens in a new tab.

  To set or change the alternate room, paste its link between the quotes below.
  While the line still says PASTE-TELEMOST-LINK-HERE, nothing extra is shown on
  the site.
*/
(function () {
  "use strict";

  var ALTERNATE_ROOM = "https://telemost.yandex.com/j/60307032289433";

  if (!/^https:\/\//.test(ALTERNATE_ROOM)) return;
  var links = document.querySelectorAll(".alt-room-link");
  for (var i = 0; i < links.length; i++) {
    links[i].href = ALTERNATE_ROOM;
    links[i].hidden = false;
  }
  var boxes = document.querySelectorAll(".alt-room");
  for (var j = 0; j < boxes.length; j++) boxes[j].hidden = false;
})();
