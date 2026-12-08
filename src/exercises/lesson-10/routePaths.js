// This lesson's app is mounted by the course site at /lessons/lesson-10/*,
// so every link inside it needs this prefix to land on the right route.
export const BASE_PATH = '/lessons/lesson-10';

export const paths = {
  home: BASE_PATH,
  checkout: `${BASE_PATH}/checkout`,
  account: `${BASE_PATH}/account`,
  product: (id) => `${BASE_PATH}/products/${id}`,
};
