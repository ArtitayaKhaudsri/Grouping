import { groupUsersByDepartment } from './user-grouping';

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
});