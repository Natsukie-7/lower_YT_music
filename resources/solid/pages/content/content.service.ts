import api from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/solid-query";

export function createItemFileQuery(fileId: number) {
  return useQuery(() => ({
    queryKey: ["file", fileId],
    queryFn: async function () {
      interface FileResult {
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
      const { data } = await api.get<{ data: FileResult }>(`/files/${fileId}/`);

      return data.data;
    },
  }));
}

export function useDeleteFileMutation() {
  const queryClient = useQueryClient();

  return useMutation(() => ({
    mutationFn: async (fileId: number) => {
      await api.delete(`/files/${fileId}/`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["file"] });
    },
  }));
}

export function useUpdateFileMutation() {
  const queryClient = useQueryClient();

  return useMutation(() => ({
    mutationFn: async ({
      fileId,
      payload,
    }: {
      fileId: number;
      payload: {
        title?: string;
        description?: string;
        file?: string;
      };
    }) => {
      const { data } = await api.put(`/files/${fileId}/`, payload);
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["file"] });
    },
  }));
}
