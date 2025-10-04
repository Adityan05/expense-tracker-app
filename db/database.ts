// src/db/database.ts
import * as SQLite from "expo-sqlite";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

export type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Health"
  | "Other";

export type Expense = {
  id: string;          // uuid string
  name: string;
  amount: number;
  category: Category;
  date: string;        // ISO string
};

let db: SQLite.SQLiteDatabase | null = null;

export async function getDB() {
  if (db) return db;
  // db = await SQLite.openDatabaseAsync("expenses.db");
  db = await SQLite.openDatabaseAsync("expenses.db", {
    useNewConnection: true  // Add this option
  });
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date DESC);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);
  `);
  return db;
}

export async function totalsByCategoryWeekly(lastNWeeks = 1) {
  const d = await getDB();
  const rows = await d.getAllAsync<{ category: Category; total: number }>(
    `SELECT category, SUM(amount) as total
     FROM expenses 
     WHERE date(date) >= date('now', 'weekday 0', '-6 days')
     AND date(date) <= date('now')
     GROUP BY category
     ORDER BY total DESC`
  );
  return rows;
}

export async function totalsByCategoryToday() {
  const d = await getDB();
  const todayISO = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const rows = await d.getAllAsync<{ category: Category; total: number }>(
    `SELECT category, SUM(amount) as total
     FROM expenses 
     WHERE date(date) = ?
     GROUP BY category
     ORDER BY total DESC`,
    [todayISO]
  );
  return rows;
}

export async function addExpense(e: Omit<Expense, "id" | "date"> & { date?: string }) {
  const d = await getDB();
  // const id = crypto.randomUUID();// NOT WORKING
  const id = uuidv4();
  const date = e.date ?? new Date().toISOString();
  await d.runAsync(
    "INSERT INTO expenses (id, name, amount, category, date) VALUES (?, ?, ?, ?, ?)",
    [id, e.name.trim(), Number(e.amount), e.category, date]
  );
  return { id, ...e, amount: Number(e.amount), date } as Expense;
}

export async function updateExpense(e: Expense) {
  const d = await getDB();
  await d.runAsync(
    "UPDATE expenses SET name = ?, amount = ?, category = ?, date = ? WHERE id = ?",
    [e.name.trim(), Number(e.amount), e.category, e.date, e.id]
  );
  return e;
}

export async function deleteExpense(id: string) {
  const d = await getDB();
  await d.runAsync("DELETE FROM expenses WHERE id = ?", [id]);
}

export async function getExpense(id: string) {
  const d = await getDB();
  const row = await d.getFirstAsync<Expense>("SELECT * FROM expenses WHERE id = ?", [id]);
  return row ?? null;
}

export async function listExpenses(limit = 200, offset = 0) {
  const d = await getDB();
  const rows = await d.getAllAsync<Expense>(
    "SELECT * FROM expenses ORDER BY datetime(date) DESC LIMIT ? OFFSET ?",
    [limit, offset]
  );
  return rows;
}

// Sectioned data for “Today” and “Past 30 days”
export async function listSectioned() {
  const d = await getDB();
  const todayISO = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  const todays = await d.getAllAsync<Expense>(
    "SELECT * FROM expenses WHERE date(date)=? ORDER BY datetime(date) DESC",
    [todayISO]
  );
  const past = await d.getAllAsync<Expense>(
    "SELECT * FROM expenses WHERE date(date) < date('now') AND date(date) >= date('now','-30 day') ORDER BY datetime(date) DESC"
  );
  return [
    { title: "Today", data: todays },
    { title: "Past", data: past },
  ] as Array<{ title: string; data: Expense[] }>;
}

// Aggregations for charts
export async function totalsByCategory(lastNDays = 30) {
  const d = await getDB();
  const rows = await d.getAllAsync<{ category: Category; total: number }>(
    `SELECT category, SUM(amount) as total
     FROM expenses
     WHERE date(date) >= date('now', ?)
     GROUP BY category
     ORDER BY total DESC`,
    [`-${lastNDays} day`]
  );
  return rows;
}

export async function totalsByWeek(lastNWeeks = 1) {
  const d = await getDB();
  const rows = await d.getAllAsync<{ day: string; total: number }>(
    `SELECT strftime('%w', date) as dow, SUM(amount) as total
     FROM expenses
     WHERE date(date) >= date('now', 'weekday 0', '-6 days')
     AND date(date) <= date('now')
     GROUP BY dow`
  );
  
  // Map to Sun-Sat order (0-6)
  const map = new Map(rows.map(r => [r.day, r.total]));
  const order = ["0","1","2","3","4","5","6"]; // Sun-Sat
  return order.map(k => map.get(k) ?? 0);
}

export async function monthlyTotals(lastNMonths = 6) {
  const d = await getDB();
  const rows = await d.getAllAsync<{ ym: string; total: number }>(
    `SELECT strftime('%Y-%m', date) as ym, SUM(amount) as total
     FROM expenses
     WHERE date(date) >= date('now','start of month','-${lastNMonths-1} month')
     GROUP BY ym
     ORDER BY ym`
  );
  return rows;
}
