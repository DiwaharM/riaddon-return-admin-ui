

export const getStorage = (key) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.getItem(key);
      }
}
export const setStorage = (key, value) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.setItem(key, value);
      }
}
export const removeStorage = (key) => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.removeItem(key);
      }
}
// export const clearStorage = () => {
//     if (typeof window !== 'undefined' && window.sessionStorage) {
//         //  sessionStorage.clear();
//       }
// }