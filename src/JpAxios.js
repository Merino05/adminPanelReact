import axios from "axios";

export const jsAxios = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    Authorization: "Bearer ejwur744759878tyuiweitewytyw3ur78uityuef7...",
    "Content-Type": "appliation/json",
  },
  //اگر خطا داد پنج ثانیه هم صبر میکنه دوباره درخواست میده بلکه دوباره جواب داد
  timeout: 5000,
  timeoutErrorMessage: "Your request took more than 5 seconds to be responded...",
});