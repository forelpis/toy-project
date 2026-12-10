// Fired when the user clicks the 구석 logo. Navigating to "/" while already on "/" keeps the page
// mounted, so the writing flow listens for this and starts over (dropping any text in memory).
export const HOME_RESET_EVENT = 'guseok:home-reset'

export const requestHomeReset = () => window.dispatchEvent(new Event(HOME_RESET_EVENT))
