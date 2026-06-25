import { User } from '../models/user';

export function groupUsersByDepartment(users: User[]): Map<string, User[]> {

  const grouped = new Map<string, User[]>();

  for (const user of users) {
    const department = user.company?.department?.trim() || 'Unknown';
    const existing = grouped.get(department);
    if (existing) {
      existing.push(user);
    } else {
      grouped.set(department, [user]);
    }
  }

  return grouped;
}