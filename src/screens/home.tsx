import { getActiveProjects } from "@/services/example";
import { exampleStore } from "@/store/example.store";
import { useEffect } from "react";

export default function Home() {
  const dataExampleStore = exampleStore((state) => state.data);
  useEffect(() => {
    data();
  }, []);
  const data = async () => {
    const response = await getActiveProjects();
    console.log(response.data);
  };
  return (
    <div className="text-white">
      <h1>HOLA SOY HOME</h1>
      {dataExampleStore && (
        <ul className="bg-red-500">
          <li>{dataExampleStore.completed}</li>
          <li>{dataExampleStore.id}</li>
          <li>{dataExampleStore.title}</li>
          <li>{dataExampleStore.userId}</li>
        </ul>
      )}
    </div>
  );
}
