// A full page load on purpose: the login pages have their own layout and styles
export const leave = url => {
  location.assign(url);
};
