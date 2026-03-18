import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosHeaders,
  RawAxiosRequestHeaders,
} from "axios";

type Params = Record<string, string | number | boolean>;
type AxiosHeadersType = RawAxiosRequestHeaders | AxiosHeaders;

interface GetConfig<P extends Params = Params> {
  params?: P;
  headers?: AxiosHeadersType;
}

interface BodyConfig<B = unknown> {
  body?: B;
  headers?: AxiosHeadersType;
}

export class ApiFactory {
  private axiosInstance: AxiosInstance;

  constructor(
    private csrf: string,
    private baseURL: string = "/api"
  ) {
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      withCredentials: true,
      validateStatus: () => true,
    });
  }

  private async request<R>(
    method: string,
    url: string,
    options?: {
      params?: Params;
      headers?: AxiosHeadersType;
      data?: unknown;
    }
  ): Promise<{ data: R; status: number }> {
    const filteredParams = options?.params
      ? Object.fromEntries(Object.entries(options.params).filter(([_, v]) => v != null))
      : undefined;

    const headers: RawAxiosRequestHeaders = {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": this.csrf,
      ...(options?.headers || {}),
    };

    const token = localStorage.getItem("apiAuthorizationKey");
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const config: AxiosRequestConfig = {
      method,
      url,
      headers,
      params: filteredParams,
      data: options?.data,
    };

    const response = await this.axiosInstance.request<R>(config);

    return { data: response.data, status: response.status };
  }

  // GET
  get<R, P extends Params = Params>(
    url: string,
    config?: GetConfig<P>
  ): Promise<{ data: R; status: number }> {
    return this.request<R>("GET", url, {
      params: config?.params,
      headers: config?.headers,
    });
  }

  // POST
  post<R, B = unknown>(
    url: string,
    body?: B,
    config?: BodyConfig
  ): Promise<{ data: R; status: number }> {
    return this.request<R>("POST", url, {
      data: body,
      headers: config?.headers,
    });
  }

  // PUT
  put<R, B = unknown>(
    url: string,
    body?: B,
    config?: BodyConfig
  ): Promise<{ data: R; status: number }> {
    return this.request<R>("PUT", url, {
      data: body,
      headers: config?.headers,
    });
  }

  // DELETE
  delete<R, B = unknown>(
    url: string,
    body?: B,
    config?: BodyConfig
  ): Promise<{ data: R; status: number }> {
    return this.request<R>("DELETE", url, {
      data: body,
      headers: config?.headers,
    });
  }
}
