export const THEME_KEY = "memo:theme";

// 첫 화면이 그려지기 전에 저장해 둔 테마를 적용해 깜빡임을 막는다. layout의 <head>에 넣는다.
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
