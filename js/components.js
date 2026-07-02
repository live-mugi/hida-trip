/**
 * Shared UI components for trip itinerary pages.
 * Eliminates duplicated HTML patterns by providing reusable rendering functions.
 */

function escapeHtml(str) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

/**
 * Render a train info box.
 * @param {Object} train - { icon, direction, date, name, route, seat }
 */
function renderTrainBox(train) {
  return '<div class="tb">'
    + '<div class="tt">' + train.icon + ' ' + train.direction + '｜' + train.date + '</div>'
    + '<div class="td">特急 <strong>' + escapeHtml(train.name) + '</strong>　' + escapeHtml(train.route) + '</div>'
    + '<div class="ts">' + escapeHtml(train.seat) + '</div>'
    + '</div>';
}

/**
 * Render a spot card with image, description, and link.
 * @param {Object} spot - { img, alt, desc, linkUrl, linkText }
 *   img is optional (some spots have no image).
 */
function renderSpotCard(spot) {
  var html = '<div class="sc">';
  if (spot.img) {
    html += '<img src="' + spot.img + '" alt="' + escapeHtml(spot.alt || '') + '">';
  }
  html += '<div class="sc-body">'
    + '<p>' + spot.desc + '</p>'
    + '<a class="sl" href="' + spot.linkUrl + '" target="_blank">' + spot.linkText + '</a>'
    + '</div></div>';
  return html;
}

/**
 * Render a single timeline item.
 * @param {Object} item - { time, activity, highlight, spot }
 *   spot is optional (only for highlighted sightseeing items).
 */
function renderTimelineItem(item) {
  var hlClass = item.highlight ? ' hl' : '';
  var html = '<div class="ti' + hlClass + '">'
    + '<div class="tm' + hlClass + '">' + escapeHtml(item.time) + '</div>'
    + '<div class="ac">' + item.activity + '</div>';
  if (item.spot) {
    html += renderSpotCard(item.spot);
  }
  html += '</div>';
  return html;
}

/**
 * Render a hotel info block.
 * @param {Object} hotel - { name, url }
 */
function renderHotel(hotel) {
  return '<div class="ht">'
    + '<span class="hl-l">\uD83C\uDFE8 宿泊</span>'
    + escapeHtml(hotel.name)
    + '<a href="' + hotel.url + '" target="_blank">公式サイト →</a>'
    + '</div>';
}

/**
 * Render a Google Maps button.
 * @param {number} dayNum
 * @param {string} mapUrl
 */
function renderMapButton(dayNum, mapUrl) {
  return '<a class="mb" target="_blank" href="' + mapUrl + '">'
    + '\uD83D\uDDFA️ DAY' + dayNum + ' Googleマップ</a>';
}

/**
 * Render a full day section with header, timeline, hotel, and map.
 * @param {Object} day - { num, dateLabel, items, hotel, mapUrl }
 */
function renderDaySection(day) {
  var html = '<section class="ds">'
    + '<div class="dh"><span class="db">DAY ' + day.num + '</span>'
    + '<span class="dtl">' + escapeHtml(day.dateLabel) + '</span></div>'
    + '<div class="tl">';

  for (var i = 0; i < day.items.length; i++) {
    html += renderTimelineItem(day.items[i]);
  }

  html += '</div>';

  if (day.hotel) {
    html += renderHotel(day.hotel);
  }
  if (day.mapUrl) {
    html += renderMapButton(day.num, day.mapUrl);
  }

  html += '</section>';
  return html;
}

/**
 * Render a summary item in the spot list.
 * @param {Object} item - { icon, name, date }
 */
function renderSummaryItem(item) {
  return '<div class="si">'
    + '<span>' + item.icon + ' ' + escapeHtml(item.name) + '</span>'
    + '<span style="color:#4a90a4;font-size:.85em">' + escapeHtml(item.date) + '</span>'
    + '</div>';
}

/**
 * Render the spot summary section.
 * @param {Array} spots - array of { icon, name, date }
 */
function renderSummary(spots) {
  var html = '<div class="ss"><h3>\u2705 訪問スポット一覧</h3><div class="sg">';
  for (var i = 0; i < spots.length; i++) {
    html += renderSummaryItem(spots[i]);
  }
  html += '</div></div>';
  return html;
}

/**
 * Render the notes/warnings section.
 * @param {Array} notes - array of HTML strings (may contain <strong> tags)
 */
function renderNotes(notes) {
  var html = '<div class="ns"><h3>当日の注意ポイント</h3><ul>';
  for (var i = 0; i < notes.length; i++) {
    html += '<li>' + notes[i] + '</li>';
  }
  html += '</ul></div>';
  return html;
}

/**
 * Render the full itinerary into a target element.
 * @param {string} targetId - DOM element ID to render into
 * @param {Object} data - full trip data object
 */
function renderItinerary(targetId, data) {
  var el = document.getElementById(targetId);
  if (!el) return;

  var html = '';

  for (var i = 0; i < data.trains.length; i++) {
    html += renderTrainBox(data.trains[i]);
  }

  for (var i = 0; i < data.days.length; i++) {
    html += renderDaySection(data.days[i]);
  }

  html += renderSummary(data.summary);
  html += renderNotes(data.notes);

  el.innerHTML = html;
}
