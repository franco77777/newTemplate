import { api } from "@/api";

import { exampleStore } from "@/store/example.store";

const setDataStore = exampleStore.getState().setData;
export const getActiveProjects = async () => {
  try {
    const response = await api.get("/todos/1");

    console.log("getActiveProjects response", response.data);
    if (!response) {
      return null;
    }

    setDataStore(response.data);
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
