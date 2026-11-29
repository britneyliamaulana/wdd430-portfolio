
import { sql } from './db';

export async function getUserByEmail(email: string) {
  const users = await sql`
    SELECT id, name, email, password_hash
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `;

  const user = users[0];

  if (!user) return null;

  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    passwordHash: user.password_hash,
  };
}
