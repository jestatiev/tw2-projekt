// Redux čuva samo obične objekte, pa se ApiError pretvara u serijalizirani oblik.
export const serializeError = (error) => ({
  kind: error?.kind ?? 'unknown',
  status: error?.status ?? 0,
  message: error?.message ?? 'Došlo je do neočekivane pogreške.',
  fields: error?.fields ?? {},
})
