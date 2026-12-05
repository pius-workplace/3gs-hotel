// 3Gs mark: a ring with a three-leaf sprig (Green, Grand, Garden)
export const Mark = ({ size = 38, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" {...p}>
    <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M32 50V25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M32 27c-1-8 3-13 9-14 1 7-3 12-9 14z" fill="currentColor" />
    <path d="M32 35c-3-7-9-9-14-7 2 6 8 9 14 7z" fill="currentColor" />
    <path d="M32 41c3-6 9-8 14-6-2 6-8 8-14 6z" fill="currentColor" />
  </svg>
);

export const WaIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
  </svg>
);
export const Play = (p) => (<svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M8 5.5v13l11-6.5z" /></svg>);
export const Pause = (p) => (<svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>);
export const ArrL = (p) => (<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" {...p}><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>);
export const ArrR = (p) => (<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" {...p}><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>);

export const PhoneIcon = (p) => (<svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" d="M5 3.5h3.2l1.6 4.2-2 1.4a11 11 0 0 0 7.1 7.1l1.4-2 4.2 1.6V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/></svg>);
