/* 자동: 휴대폰과 태블릿(손가락, 기기 이름, 좁은 화면 중 하나)만 어두운 설정을 따라 밤 화면. 내 정보에서 직접 고르면 그대로 따른다 */
{ const r = document.documentElement, fit = () => r.classList.toggle("phone", matchMedia("(pointer:coarse),(any-pointer:coarse) and (hover:none),(max-width:600px)").matches || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent));
  fit(); addEventListener("resize", fit);
  try { r.dataset.look = localStorage.getItem("jeonyeok-turtle-look") || "auto"; } catch { r.dataset.look = "auto"; } }
