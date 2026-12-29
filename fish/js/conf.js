/* 출시할 때 채우는 칸. 비워 두면 그 기능만 숨는다.
   google: 구글 클라우드에서 만든 '웹 애플리케이션' OAuth 클라이언트 ID (…apps.googleusercontent.com)
   api:    우리 서버 주소(…workers.dev). 넣으면 큰바다, 랭킹, 번호로 기기 잇기, 만조·간조가 켜진다
   mail:   개인정보 안내와 문의에 보일 메일 주소
   ads:    광고는 나중에. 지금은 늘 false */
window.FT = window.FT || {};
FT.CONF = Object.assign({ google: '', api: '', mail: '', ads: false }, FT.CONF);
