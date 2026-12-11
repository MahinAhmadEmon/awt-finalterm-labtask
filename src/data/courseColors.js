const courseColors = {
  'Web Technologies': '#4f46e5',
  'Data Structures': '#0891b2',
  'Database Systems': '#059669',
  'Algorithms': '#d97706',
  'Machine Learning': '#7c3aed',
  'Software Engineering': '#db2777',
  'Circuit Analysis': '#dc2626',
  'Statistics': '#2563eb',
  'Marketing': '#ca8a04',
  'Computer Networks': '#0d9488',
}

const DEFAULT_COLOR = '#64748b'

export function getCourseColor(courseName) {
  return courseColors[courseName] || DEFAULT_COLOR
}