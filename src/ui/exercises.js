/**
 * Guided QA exercises. They give a goal, an account and a starting point, never a solution:
 * texts are in the dictionaries (`exercise.<id>.title` and `.goal`).
 */
export const LEVELS = ['beginner', 'intermediate', 'advanced'];

export const EXERCISES = [
  { id: 'EXO-01', level: 'beginner', account: 'standard_user / demo123', start: ['products'] },
  { id: 'EXO-02', level: 'beginner', account: null, start: ['cart'] },
  { id: 'EXO-03', level: 'beginner', account: null, start: ['register'] },
  { id: 'EXO-04', level: 'beginner', account: 'problem_user / demo123', start: ['products'] },
  { id: 'EXO-05', level: 'beginner', account: 'error_user / demo123', start: ['checkout'] },
  { id: 'EXO-06', level: 'beginner', account: 'i18n_user / demo123', start: ['cart'] },
  { id: 'EXO-07', level: 'intermediate', account: 'standard_user / demo123', start: ['orders'] },
  { id: 'EXO-08', level: 'intermediate', account: 'rounding_user / demo123', start: ['cart'] },
  { id: 'EXO-09', level: 'intermediate', account: 'a11y_user / demo123', start: ['profile'] },
  { id: 'EXO-10', level: 'intermediate', account: 'standard_user / demo123', start: ['emails'] },
  { id: 'EXO-11', level: 'intermediate', account: 'standard_user / demo123', start: ['orders'] },
  { id: 'EXO-12', level: 'intermediate', account: null, start: ['cart'] },
  { id: 'EXO-13', level: 'advanced', account: 'glitch_user / demo123', start: ['checkout'] },
  { id: 'EXO-14', level: 'advanced', account: null, start: ['products'] },
  { id: 'EXO-15', level: 'advanced', account: 'admin_user / admin123', start: ['admin'] },
  { id: 'EXO-16', level: 'advanced', account: 'standard_user / demo123', start: ['orders'] },
];
