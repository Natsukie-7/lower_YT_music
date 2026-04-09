import api from "@/api";
import { useQuery } from "@tanstack/solid-query";

export interface Files {
  createdAt: string;
  description: string;
  id: number;
  mimeType: string;
  src: string;
  title: string;
  updatedAt: string;
  user: {
    id: number;
    name: string;
  };
}

export default function createHomeService() {
  return useQuery(() => ({
    queryKey: ["files"],
    queryFn: async () => {
      const { data } = await api.get<{ data: Files[] }>("/files/");
      return data.data;
    },
  }));
}
