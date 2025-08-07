import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';

export const createDb = (url: string) => {
  return drizzle(url);
}