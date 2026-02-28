import { formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Formats a date string into a human-readable "time ago" format
 * @param {string|Date} dateString - ISO date string or Date object
 * @returns {string} Human-readable time ago string (e.g., "2 hours ago", "3 days ago")
 */
export const formatTimeAgo = (dateString) => {
  if (!dateString) return '';
  
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
  return formatDistanceToNow(date, { addSuffix: true });
};
