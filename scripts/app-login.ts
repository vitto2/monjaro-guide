/*
 * The database user of the app. Alone it can do nothing: it only has the right to switch to
 * "app_user", which sees the rows of one person at a time and cannot change tables.
 */
export const APP_LOGIN = "dia_da_caneta_app";

/** The password is random letters, digits, "-" and "_", so it fits in SQL and in an address. */
export function appLoginStatements(password: string, exists: boolean): string[] {
  if (!/^[\w-]{32,}$/.test(password)) throw new Error("Unexpected password format.");
  return [
    `${exists ? "ALTER" : "CREATE"} ROLE ${APP_LOGIN} LOGIN NOINHERIT PASSWORD '${password}'`,
    `GRANT app_user TO ${APP_LOGIN}`,
  ];
}

export function withAppLogin(address: string, password: string): string {
  const url = new URL(address);
  url.username = APP_LOGIN;
  url.password = password;
  return url.toString();
}

const databaseOf = (address: string) => {
  const url = new URL(address);
  return `${url.hostname.replace("-pooler.", ".")}${url.pathname}`;
};
/** Both addresses must lead to the same place, or the app would change to another database. */
export const isSameDatabase = (one: string, other: string) => databaseOf(one) === databaseOf(other);

/** Changes only the DATABASE_URL line and keeps everything else in the file as it is. */
export function replaceDatabaseUrl(file: string, address: string): string {
  const line = /^DATABASE_URL=[^\r\n]*/gm;
  if (file.match(line)?.length !== 1) throw new Error("Expected one DATABASE_URL line.");
  return file.replace(line, () => `DATABASE_URL="${address}"`);
}
