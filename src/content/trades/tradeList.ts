import type { Trade } from "./trade";
import { dachdecker, elektriker, maler, schreiner } from "./trades";

export const trades: Trade[] = [maler, elektriker, dachdecker, schreiner];

export const findTrade = (path: string) => trades.find((trade) => trade.path === path);
