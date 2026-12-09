/* Shared Lenis instance so pages can call scrollTo. */
let instance = null;
export const setLenis = (l) => { instance = l; };
export const getLenis = () => instance;
