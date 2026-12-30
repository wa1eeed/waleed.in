'use strict';
/* In-panel notifications (Orbit bell pattern). One collection on the
   store; created on new request, article/social review, scheduled
   publishing, inbound reply and mail failure. */
const store = require('./store');

function notify(d, { type, title, body = '', href = '' }) {
  d.notifications = Array.isArray(d.notifications) ? d.notifications : [];
  const item = { id: store.id(), type, title, body, href,
    read: false, createdAt: new Date().toISOString() };
  d.notifications.unshift(item);
  if (d.notifications.length > 500) d.notifications = d.notifications.slice(0, 500);
  return item;
}
module.exports = { notify };
