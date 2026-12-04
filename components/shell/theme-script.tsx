/**
 * Runs before first paint: applies the stored theme (light | dark) and grid
 * overlay preference to <html> so there is no flash. "system" leaves the
 * attribute off and lets `color-scheme: light dark` follow the OS.
 */
const script = `(()=>{try{var d=document.documentElement,t=localStorage.getItem("modulo:theme");if(t==="light"||t==="dark")d.dataset.theme=t;if(localStorage.getItem("modulo:grid")==="on")d.dataset.grid="on"}catch(e){}})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
