import { hash, verify } from '@node-rs/argon2';
import type { Options } from '@node-rs/argon2';

const options: Options = {
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
  outputLen: 32,
  algorithm: 2,
};

export async function hashPassword(password: string): Promise<string> {
  const result = await hash(password, options);

  return result;
}

export async function verifyPassword(data: {
  password: string;
  hash: string;
}): Promise<boolean> {
  const { password, hash } = data;

  const result = await verify(hash, password, options);

  return result;
}
