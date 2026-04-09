import api from "@/api";
import { useMutation } from "@tanstack/solid-query";
import { NewInterface } from "./new";
import convertFileToBase64 from "@/tools/convertFileToBase64";

type FileResponse = {
  data: {
    file: {
      description: string;
      id: number;
      mime_type: string;
      src: string;
      title: string;
    };
  };
};

export default function createNewFileMutation() {
  return useMutation(() => ({
    mutationFn: async (formParams: NewInterface.SubmitForm) => {
      const { file, ...others } = formParams;

      const encodedFile = await convertFileToBase64(file);

      const postParams = {
        ...others,
        file: encodedFile,
      };

      const { data } = await api.post<FileResponse>("/files/", postParams);

      return data.data.file;
    },
  }));
}
