export const navigate = (path: string) => {
  window.history.pushState({}, '', path);
  
  // Dispatch both popstate and a custom event for immediate response
  window.dispatchEvent(new PopStateEvent('popstate'));
  
  // Also dispatch storage event as a fallback trigger
  window.dispatchEvent(new Event('pushstate'));
};
