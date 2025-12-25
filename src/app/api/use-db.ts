import { connect, set } from "mongoose";

set('strictQuery', true);

export function useDb() {
  return connect('mongodb://127.0.0.1:27017/shopDb');
}