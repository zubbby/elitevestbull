/**
 * Log email_notifications from API responses in the browser devtools console.
 */

function logOneEmailNotification(n) {
  if (!n || typeof n !== 'object') return;

  const label = `[Email] ${n.template || '?'} → ${n.recipient || '?'}`;

  if (n.sent) {
    console.info(`${label} — sent successfully`, n.log_id != null ? { log_id: n.log_id } : '');
    return;
  }

  if (n.skipped) {
    console.info(`${label} — skipped`, ...(n.hints?.length ? [n.hints] : []));
    return;
  }

  if (n.queued) {
    console.info(`${label} — queued (sending in background)`);
    return;
  }

  console.group(`%c${label} — FAILED`, 'color:#ef4444;font-weight:bold');
  if (n.error) console.error('Error:', n.error);
  if (n.errno != null) console.error('Errno:', n.errno);
  if (n.log_id != null) console.error('EmailLog id:', n.log_id);
  if (Array.isArray(n.hints) && n.hints.length) {
    console.warn('How to fix:');
    n.hints.forEach((h) => console.warn(' •', h));
  }
  console.debug('Full payload:', n);
  console.groupEnd();
}

/**
 * @param {unknown} data - Axios response.data or nested object
 */
export function logEmailNotificationsFromResponse(data) {
  if (!data || typeof data !== 'object') return;

  const list = data.email_notifications;
  if (Array.isArray(list) && list.length > 0) {
    list.forEach(logOneEmailNotification);
    return;
  }

  // Some endpoints may nest under a key later — shallow search one level
  for (const value of Object.values(data)) {
    if (value && typeof value === 'object' && Array.isArray(value.email_notifications)) {
      value.email_notifications.forEach(logOneEmailNotification);
    }
  }
}
