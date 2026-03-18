import api from "@/api";
import { useMutation } from "@tanstack/solid-query";
import { NewInterface } from "./new";
import convertFileToBase64 from "@/tools/convertFileToBase64";

export default function createNewFileMutation() {
  return useMutation(() => ({
    mutationFn: async function (formParams: NewInterface.SubmitForm) {
      const { file, ...others } = formParams;

      const encodedFile = await convertFileToBase64(file);

      const postParams = {
        ...others,
        file: encodedFile,
      };

      const respose = await api.post<{ data: unknown }>("/files/", postParams);

      console.log(respose);
    },
  }));
}
