import { UserManagementClient } from '@users-au/client/server';

export function listUsers(env = process.env, { search, cursor } = {}) {
  const host = env.USERSAU_ISSUER;
  const clientId = env.USERSAU_CLIENT_ID;
  const clientSecret = env.USERSAU_CLIENT_SECRET;
  if (!host || !clientId || !clientSecret) {
    throw new Error('Set USERSAU_ISSUER, USERSAU_CLIENT_ID and USERSAU_CLIENT_SECRET on the server.');
  }
  const client = new UserManagementClient({ host, clientId, clientSecret });
  return client.listUsers({ limit: 10, search, cursor });
}
