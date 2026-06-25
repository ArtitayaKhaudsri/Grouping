import { describe, it, expect } from 'vitest';
import { groupUsersByDepartment } from './utils/user-grouping';

describe('groupUsersByDepartment', () => {
  it('should group users by department', () => {
    const users: any[] = [
      {
        firstName: 'John',
        company: {
          department: 'IT'
        }
      },
      {
        firstName: 'Jane',
        company: {
          department: 'HR'
        }
      },
      {
        firstName: 'Mike',
        company: {
          department: 'IT'
        }
      }
    ];

    const result = groupUsersByDepartment(users);

    expect(result.get('IT')?.length).toBe(2);
    expect(result.get('HR')?.length).toBe(1);
  });

  it('should put users without department into Unknown', () => {

    const users: any[] = [
      {
        firstName: 'John',
        company: {}
      }
    ];

    const result = groupUsersByDepartment(users);

    expect(result.get('Unknown')?.length).toBe(1);
  });

  it('should return empty map when input is empty', () => {

    const result = groupUsersByDepartment([]);

    expect(result.size).toBe(0);
  });
});
