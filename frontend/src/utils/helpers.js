export function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return '—';
  const today = new Date();
  const dob = new Date(dateOfBirth);
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

export function getGenderLabel(gender) {
  const map = { MALE: 'Male', FEMALE: 'Female', OTHER: 'Other' };
  return map[gender] || gender;
}

export function getStatusColor(status) {
  const map = {
    ACTIVE: 'success',
    APPROVED: 'success',
    COMPLETED: 'success',
    SCHEDULED: 'info',
    PENDING_APPROVAL: 'warning',
    DRAFT: 'default',
    MISSED: 'danger',
    CANCELLED: 'danger',
  };
  return map[status] || 'default';
}
