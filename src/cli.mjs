import { parseArgs } from 'node:util';
import { listUsers } from './users.mjs';

try {
  const { values } = parseArgs({ options: { search: { type: 'string' }, cursor: { type: 'string' } } });
  const page = await listUsers(process.env, values);
  console.table(page.data.map(({ id, name, email }) => ({ id, name, email })));
  if (page.next_cursor) console.log('More results are available. Run with --cursor', page.next_cursor);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
