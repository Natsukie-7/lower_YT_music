export const encodeDoubleB64 = (value: string) => window.btoa(window.btoa(String(value)));

export const decodeDoubleB64 = (value: string | null | undefined) => {
  try {
    if (!value) {
      return null;
    }

    const normalized = String(value);

    return window.atob(window.atob(normalized));
  } catch (error) {
    return null;
  }
};

export const encodeDoubleB64Id = (value: number | string) => encodeDoubleB64(String(value));

export const decodeDoubleB64Id = (value: string) => {
  try {
    const decoded = decodeDoubleB64(value);
    if (!decoded) {
      return null;
    }

    return parseInt(decoded);
  } catch (error) {
    return null;
  }
};
