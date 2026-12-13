export const getTimeAge = (postTime) => {
  let date = new Date();
  let newDate = new Date(postTime);

  let years = Math.abs(newDate.getFullYear() - date.getFullYear());
  if (years !== 0) return years === 1 ? "1 year ago" : `${years} years ago`;
  let months = Math.abs(newDate.getMonth() - date.getMonth());
  if (months !== 0)
    return months === 1 ? "1 month ago" : `${months} months ago`;
  let days = Math.abs(newDate.getDate() - date.getDate());
  if (days !== 0) return days === 1 ? "1 day ago" : `${days} days ago`;
  let hours = Math.abs(newDate.getHours() - date.getHours());
  if (hours !== 0) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  let minutes = Math.abs(newDate.getMinutes() - date.getMinutes());
  if (minutes !== 0) return minutes === 1 ? "1 min ago" : `${minutes} mins ago`;
  let seconds = Math.abs(newDate.getSeconds() - date.getSeconds());
  if (seconds !== 0)
    return seconds === 1 ? "1 second ago" : `${seconds} seconds ago`;
};
