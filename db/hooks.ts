// src/db/hooks.ts
import { useCallback, useEffect, useState } from "react";
import type { Category, Expense } from "./database";
import {
  addExpense as add,
  listSectioned,
  monthlyTotals,
  totalsByCategory, totalsByCategoryToday, totalsByCategoryWeekly, totalsByWeek
} from "./database";

export function useSectionedExpenses() {
  const [sections, setSections] = useState<Array<{ title: string; data: Expense[] }>>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      setSections(await listSectioned());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return { sections, loading, refresh };
}

export function useAddExpense() {
  const save = async (name: string, amount: number | string, category: Category) => {
    return await add({ name, amount: Number(amount), category });
  };
  return { save };
}

export function useCharts() {
  const [weekly, setWeekly] = useState<number[]>([]);
  const [monthly, setMonthly] = useState<{ ym: string; total: number }[]>([]);
  const [byCategory, setByCategory] = useState<{ category: string; total: number }[]>([]);
  const [byCategoryWeekly, setByCategoryWeekly] = useState<{ category: string; total: number }[]>([]); 
  const [byCategoryToday, setByCategoryToday] = useState<{ category: string; total: number }[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setWeekly(await totalsByWeek());
      setMonthly(await monthlyTotals(6));
      const cat = await totalsByCategory(30);
      setByCategory(cat);
      const catWeekly = await totalsByCategoryWeekly();
      setByCategoryWeekly(catWeekly);
      const catToday = await totalsByCategoryToday(); 
      setByCategoryToday(catToday); 
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array since these functions don't depend on state

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { weekly, monthly, byCategory, byCategoryWeekly, byCategoryToday, loading, refresh };
}
