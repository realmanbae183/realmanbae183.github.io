/* 갯바위 자리 1064곳: 이름, 수심, 바닥, 물때, 그 자리에서 낚이는 어종과 낚시법.
   자료: 해양수산부 '갯바위낚시포인트'(공공데이터포털 15148580, 이용허락범위 제한 없음, 2022년 말 기준). tools/gaet_js.js 가 만든 파일 */
(function (G) {
  'use strict';
  const FT = (G.FT = G.FT || {}), REG = "장산도|진도 남서부|상조도·하조도·관매도|가거도|완도|금당도|초도|남해도 동부·신수도·창선도|두미도|울릉도|가의도|청산도·대모도|제주도 북서부|제주도 남부|홍도|만재도|독거군도 부근|득량만 부근|이작도·승봉도|나로도|제주도 서부·차귀도·비양도|제주도 동부|제주도 남동부|대청도·소청도|자월도|백아도·굴업도|입파도·국화도|풍도·난지도|원산도·삽시도|호도·녹도·외연도|어청도·연도|십이동파도·비안도|말도·방축도|선유도·무녀도·장자도·신시도|왕등도·위도|비금도·도초도|금오도·안도|사량도|욕지도|미륵도|비진도·매물도|거제도 북동부|연평도|영종도·용유도|안면도 북부|안면도 남 부|순천만 부근|개야도|안마도·석만도|송이도|노화도·보길도·소안도|신지도|거금도|금일도·생일도|돌산도|남해도 북부|개도·하의도·신의도|추자도|진해항 부근|수영만 부근|덕적도·소야도|문갑도·선갑도|영흥도·선재도·대부도·구봉도|제주도 남서부·가파도·마라도|목포 부근|화원 부근|거차수도 부근|추자군도|소바위|여수엑스포 부근|해남반도 부근|완도 부근|강진만 부근|고흥호 부근|거금수도 부근|낭도 부근|광양만 부근|손죽열도 부근|간수제도|대삼부도|임자도·사옥도|고이도·매화도·선도·증도|안좌도·팔금도|우이도|석모도|여서도·거문도|제주도 북동부·우도|황제도|한산도·용초도|자란만 부근|연화도 부근|갈도 부근|진해만 부근|거제도 남부|시도|진주만 부근|추도 부근|연도|제부도|흑산도·삼태도|사천대교 부근|장봉도|자은도|제주도 북부|압해도|슬도|가사도|남해도 남부|대바위공원|무의도|칠천도·가조도|암태도|진도 북부|진도 남동부|사진리|축산항|석리|금진2리|남호리|장사리|부경리|삼정항|삼정3리|구룡포항|장길리|신창리|양포항|계원2리|척사항|감포항|판지항|제전항|우가포|주전몽돌해변|신암1리|신평소공원|온정방파제|대변항|원앙대|죽도|망양휴게소|사동항|봉산리|직산리|거일리|후포항|금음리|병곡리|대진항|오호항|문암2리항|아야진항|청간해변|봉포해변|낙산항|남애항|사천진해변|어달리항|한섬방파제|후진항|덕산해수욕장|초곡항|장호항|갈남항|노곡항|나곡해수욕장|석호항|부구해수욕장|후정해수욕장|봉수항|죽변항|양정항|울진항|남대천|산포리|진복리|진복항|오산항|덕신휴게소".split('|'), BT = "바위|펄, 조개껍데기|모래|펄|펄, 모래|펄, 모래, 조개껍데기|조개껍데기|자갈|모래, 조개껍데기|조개껍데기, 펄|고운 모래|모래, 펄|자갈, 조개껍데기|펄, 고운 모래|모래, 바위|자갈, 모래|펄, 자갈|자갈, 펄|조개껍데기, 모래, 펄|자갈, 바위|고운 펄, 모래|굵은 모래, 조개껍데기|고운 모래, 자갈|모래, 자갈|조개껍데기, 펄, 모래|펄, 바위|모래, 펄, 조개껍데기|고운 모래, 조개껍데기".split('|'), TD = "조금 전후|초들물~중날물|상관없음|들물~초날물|4물~사리|들물, 날물|사리 전후, 초들물, 만조 전후|4물~12물, 들물|초들물~만조|사리 전후|들물|만조, 간조 전후|들물 전후|초들물|들물, 날물 전후|중날물~끝날물|초들물~중들물|9물~13물, 날물 전후|7물~12물|13물~6물|5물~11물|12물~4물|중들물~중날물|6물~8물||12물~3물|날물 전후|중들물~만조시|사리 전후, 초들물~중날물|조금 전후, 초들물~중날물|10물~5물|조금~3물|11물~5물, 정조전후|조금|조금 전후, 5물~8물|조금 전후, 13~5물|5물~10물|사리 전후, 10~5물|사리 전후, 초들물|10물~13물|5물~9물|사리를 피한 물때, 1~3물, 9~13물|초들물, 초날물, 5물~6물, 조금|2물~8물, 사리 전후|13물-4물, 초들물|조금~4물|초들물, 초날물, 조금 전후|사리 전후, 초날물|날물|간조~초들물|조금 전후, 3물~5물|초들물~중날|9물~13물|3~5물|5~10물|3물~5물|초날물~중날물|사리 이외 물때|3물~4물|11~13물".split('|'), FI = "gamseong:rjw,nongeo:lr,bungjangeo:w|bengedom:mjbs,gabojingeo:e,bollak:rjl,busiri:bsg,nongeo:lr,noraemi2:lrjw|gamseong:rjw,chamdom:bs,noraemi2:lrjw,doldom:wjr,dodari2:w,ureok:rw|gamseong:rjw,noraemi2:lrjw,chamdom:r,nongeo:l,bollak:rjl,ureok:lrjw,doldom:r,busiri:l|sungeo:rjh,ureok:rw,nongeo:lr,gamseong:rjw,chamdom:bs,bungjangeo:w|gamseong:rjw,bollak:rjl,noraemi2:lrjw,nongeo:lr,dodari2:w,hakkongchi:rj|chamdom:bs,bengedom:mjbs,bollak:rjl,gamseong:rjw,doldom:jrw,nongeo:lr|bollak:rjl,gabojingeo:e,noraemi2:lrjw,ureok:rw|gamseong:rjw,bengedom:mjbs,noraemi2:lrjw,chamdom:bs,nongeo:lr,bollak:rjl|bengedom:mjbs,chamdom:bs|ureok:rw,noraemi2:lrjw,godeungeo:lrj,gwangeo:rw,jukkumi:rwj,hakkongchi:rj|gamseong:rjw,nongeo:lr,ureok:rw,noraemi2:lrjw,bollak:lrj|noraemi2:lrjw,bengedom:mjbs,hanchi:lw,doldom:jrw,chamdom:rjwbs|bengedom:mjbs,hanchi:lw,noraemi2:lrjw,dokgasi:mjbs,busiri:bsg,ureok:rw|chamdom:bs,doldom:rjw,gamseong:rjw,ureok:rw,nongeo:lr|doldom:rjw,chamdom:bs,gamseong:rjw,ureok:rw,gwangeo:rw,nongeo:lr,bollak:rjl,muneo:l|chamdom:bs,gamseong:rjw,doldom:rjw,gwangeo:rw,nongeo:lr|gamseong:rjw,nongeo:lr,ureok:rw,noraemi2:lrjw,dodari2:w,hakkongchi:rj|gwangeo:lw,nongeo:lr,ureok:rw|gamseong:rjw,nongeo:lr,bollak:lrj,ureok:rw|gamseong:rjw,benjari:rj,samchi:lr,bangeo:bsg,bengedom:mjbs,hanchi:lw|chamdom:bs,doldom:jrw,bollak:lrj,bengedom:mjbs,munuiojingeo:e,dokgasi:mjbs|chamdom:bs,doldom:jrw,dageum:w,bengedom:mjbs,busiri:bsg|gwangeo:lw,noraemi2:lrjw,nongeo:lr,samchi:lr,ssombaengi:lr,ureok:lr|gwangeo:lw,noraemi2:lrjw,nongeo:lr,ssombaengi:lr,ureok:lr|gwangeo:lw,ureok:rw|noraemi2:lrjw,ureok:rw|gwangeo:lw,noraemi2:lrjw,nongeo:lr,bungjangeo:w,ureok:rw|noraemi2:lrjw,dodari2:w,ureok:lr|gwangeo:lw,nongeo:lr,dodari2:w,bungjangeo:w,ureok:rw|gamseong:rjw,gabojingeo:e,gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw,jukkumi:l|gamseong:rjw,gabojingeo:e,gwangeo:lw,nongeo:lr,ureok:rw,jukkumi:l|gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw|gamseong:rjw,gabojingeo:e,gwangeo:lw,nongeo:lr,bangeo:bsg,ureok:rw|gamseong:rjw,noraemi2:lrjw,gwangeo:lw,dodari2:w,ureok:rw|gamseong:rjw,gwangeo:lw,nongeo:lr,bungjangeo:w,ureok:rw,chamdom:bs|gwangeo:lw,noraemi2:lrjw,nongeo:lr,sungeo:rjh,ureok:rw|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,ureok:rw,chamdom:bs|gamseong:rjw,gabojingeo:e,nongeo:lr,bengedom:mjbs,bollak:lrj,hakkongchi:rj|gamseong:rjw,munuiojingeo:re,busiri:bsg,bengedom:mjbs,bollak:lrj,chamdom:bs|gamseong:rjw,bollak:lrj,nongeo:lr,ureok:rw,chamdom:bs|gamseong:rjw,nongeo:lr,noraemi2:lrjw,bungjangeo:w|gamseong:rjw,nongeo:lr,munuiojingeo:re,bollak:lrj,bengedom:mjbs,chamdom:bs|gamseong:rjw,godeungeo:jrl,dodari2:w,jeongaengi:lrj,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,noraemi2:lrjw,ureok:rw,bollak:lrj,jwichi:ch|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj|gamseong:rjw,doldom:rjw,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,bengedom:mjbs,bollak:lrj|gwangeo:rw,ureok:rw,sungeo:rjh,hongeo:w,nongeo:lr,noraemi2:lrjw|sungeo:rjh,ureok:rw,gwangeo:rw,noraemi2:lrjw,samchi:lr,bungjangeo:w|ureok:rw,gwangeo:rw,sungeo:rjh,nongeo:lr,noraemi2:lrjw,samchi:lr|ureok:rw,noraemi2:lrjw,hakkongchi:rj,gwangeo:rw,sungeo:rjh,dodari2:w|sungeo:rjh,noraemi2:lrjw,samchi:lr,bungjangeo:w,jukkumi:rw|bungjangeo:w,mangdung:w,jjangttung:h,sungeo:rjh|buse:rw,gamseong:rjw,boguchi:rw|nongeo:lr,buse:rw,gamseong:rjw,boguchi:rw|bungjangeo:w,ureok:rw,mineo:lgw,gwangeo:rw,nongeo:lr,noraemi2:lrjw|gamseong:rjw,mineo:lgw,sungeo:rjh,nongeo:lr,bungjangeo:w,ureok:rw|gamseong:rjw,nongeo:lr,noraemi2:jlrw,ureok:rw,bollak:lrj,hakkongchi:rj|gamseong:rjw,gwangeo:lw,nongeo:lr,sungeo:rjh,ureok:rw,chamdom:bs|gamseong:rjw,nongeo:lr,sungeo:rjh,bollak:lrj,ureok:rw,chamdom:bs|gamseong:rjw,gabojingeo:e,bollak:lrj,ureok:rw,chamdom:bs,hakkongchi:rj|nongeo:lr,bollak:lrj,sungeo:rjh,ureok:rw,jeongaengi:lrj,hakkongchi:rj|gamseong:rjw,gwangeo:lw,nongeo:lr,dodari2:w,ureok:rw,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,ureok:rw,chamdom:bs|gamseong:rjw,gwangeo:lw,dodari2:w,noraemi2:lrjw,bungjangeo:w,yangtae:r,ureok:rw|gamseong:rjw,sungeo:rjh,ureok:rw,noraemi2:lrjw,nongeo:lr,hakkongchi:rj,bollak:lrj,bungjangeo:w|chamdom:bs,nongeo:lr,noraemi2:lrjw,bollak:rjl,ureok:rw,bungjangeo:w|chamdom:bs,nongeo:lr,noraemi2:lrjw,bollak:rjl,ureok:rw|nongeo:lr,bungjangeo:w,gamseong:rjw|nongeo:lr,busiri:bsg,bangeo:bsg,bengedom:mjbs|gamseong:rjw,busiri:bsg,bengedom:mjbs|gamseong:rjw,doldom:jrw,jaridom:jc,nongeo:lr,bollak:lrj,chamdom:bs|dodari2:w,noraemi2:lrjw,bollak:rjl,gamseong:rjw,gabojingeo:e|bungjangeo:w,chamdom:bs,noraemi2:lrjw,dodari2:w,sungeo:rjh,jeoneo:j,busiri:bsg|noraemi2:lrjw,nongeo:lr,bungjangeo:w,sungeo:rjh,ureok:lr|gwangeo:lw,noraemi2:lrjw|noraemi2:lrjw,mangdung:w,bungjangeo:w,yangtae:lr,ureok:lr|gamseong:rjw,gwangeo:lw,doldom:rjw,noraemi2:lrjw,nongeo:lr,ureok:rw,chamdom:bs|gamseong:w,gabojingeo:e,gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw,chamdom:bs|gamseong:rjw,gwangeo:lw,nongeo:lr,ureok:rw,busiri:bsg,chamdom:bs|bengedom:mjs,nongeo:lr,jaridom:jr,bollak:lrj,hanchi:lw,chamdom:bs,busiri:bsg|gamseong:rjw,bungjangeo:w,ureok:rw,noraemi2:lrjw,nongeo:lr,bollak:rjl|gamseong:rjw,bungjangeo:w,nongeo:lr|chamdom:bs,gamseong:rjw,doldom:rjw,ureok:rw,nongeo:lr,busiri:bsg|gamseong:rjw,bengedom:mjbs,chamdom:bs,doldom:jrw,bollak:rjl,busiri:bsg|gamseong:jr,bollak:lr,jeongaengi:l,sungeo:wr|bengedom:mjbs,chamdom:bs,doldom:rjw,gamseong:rjw,nongeo:lr|gamseong:rjw,godeungeo:jrl,bollak:rjl,noraemi2:lrjw,sungeo:rjh,ureok:rw,nongeo:lr,doldom:rjw|gamseong:rjw,nongeo:lr,dodari2:w,sungeo:rjh,noraemi2:lrj,hakkongchi:rj|gamseong:rjw,sungeo:rjh,dodari2:w,mangdung:rj,bungjangeo:w|gamseong:rjw,nongeo:lr,dodari2:w,sungeo:rjh,bungjangeo:w,hakkongchi:rj|gamseong:rjw,sungeo:rjh,ureok:rw,noraemi2:lrjw,nongeo:lr,bollak:rjl|gamseong:rjw,bungjangeo:w,nongeo:lr,sungeo:rjh|bungjangeo:w,mangdung:rj,sungeo:rjh,gamseong:rjw,nongeo:lr,noraemi2:lrjw,bollak:rjl,dodari2:w|gamseong:rjw,chamdom:bs,doldom:rjw,ureok:rw,noraemi2:lrjw,nongeo:lr,sungeo:rjh,samchi:lr,muneo:l|busiri:l,noraemi2:lrjw,nongeo:l,bollak:rjl,ureok:lrjw|bollak:rjl,godeungeo:lrj,bengedom:mjsb|gamseong:rjw,noraemi2:lrjw,mineo:lr,bungjangeo:w,ureok:rw,gwangeo:rw,nongeo:lr,boguchi:rw,sungeo:rjh|gamseong:rjw,noraemi2:lrjw,gwangeo:rw,sungeo:rjh,ureok:rw,bungjangeo:w,dodari2:w,nongeo:lr|bollak:rjl,godeungeo:lrj|gamseong:rjw,noraemi2:lrjw,nongeo:lr,ureok:rw,bungjangeo:w|noraemi2:lrjw,nongeo:lr,bungjangeo:w|gamseong:rjw,doldom:wjr,chamdom:bs,dodari2:w,noraemi2:lrjw,ureok:rw|gamseong:rjw,noraemi2:lrjw,nongeo:l,hakkongchi:rj,bollak:rjl,ureok:lrjw,busiri:l|gwangeo:lw,noraemi2:lrjw,dodari2:w,bungjangeo:w,ureok:rw|gamseong:rjw,gabojingeo:e,gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw,chamdom:bs|nongeo:lr,sungeo:rjh,ureok:rw,mangdung:rj|gwangeo:lw,noraemi2:lrjw,nongeo:lr,bungjangeo:w,ureok:lr|bungjangeo:w,ureok:rw,noraemi2:lrjw,nongeo:lr,mineo:lgw,gwangeo:rw|gwangeo:lw,nongeo:lr,boguchi:w,ureok:rw|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,chamdom:bs|gamseong:rjw,bollak:lrj,ureok:rw,bengedom:mjbs|gamseong:rjw,doldom:rjw,nongeo:lr,bengedom:mjbs|gamseong:rjw,chamdom:bs,doldom:rjw,nongeo:lr,gwangeo:rw,bollak:rjl|chamdom:bs,gamseong:rjw,noraemi2:lrjw,bollak:rjl|gabojingeo:e,gamseong:rjw,noraemi2:lrjw,bengedom:mjbs,chamdom:bs,bollak:rjl,nongeo:lr,bungjangeo:w,ureok:rw|chamdom:bs,gamseong:rjw,bollak:rjl,bengedom:mjbs,nongeo:lr|gamseong:rjw,doldom:rjw,bollak:rjl,munuiojingeo:re|gamseong:rjw,gwangeo:lw,dodari2:w,bollak:rjl,bungjangeo:w,ureok:rw,hakkongchi:rj,noraemi2:lrjw,nongeo:lr,godeungeo:jrl|gamseong:rjw,gwangeo:lw,nongeo:lr,doldom:rjw,bangeo:bsg,ureok:rw|gwangeo:lw,noraemi2:lrjw,nongeo:lr,dodari2:w,ureok:rw|gamseong:rjw,dodari2:w,noraemi2:lrjw,bungjangeo:w,bengedom:mjbs,bollak:lrj|gamseong:rjw,nongeo:lr,noraemi2:lrjw,ureok:rw,bollak:lrj,bungjangeo:w|godeungeo:lrj,gamseong:rjw,noraemi2:lrjw,dodari2:w,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,bengedom:mjbs,ureok:rw,bollak:lrj,chamdom:bs|gamseong:rjw,godeungeo:lrj,nongeo:lr,bengedom:mjbs,hakkongchi:rj,bollak:lrj,chamdom:bs|gwangeo:rw,samchi:lr,jukkumi:rwj,noraemi2:lrjw,bungjangeo:w|gamseong:rjw,noraemi2:lrjw,bollak:rjl,nongeo:lr,dodari2:w,gabojingeo:e|bollak:rjl,ureok:rw,jukkumi:rw,gwangeo:rw,gamseong:rjw,bengedom:mjbs,chamdom:bs|chamdom:bs,gamseong:rjw,bollak:rjl,nongeo:lr,samchi:lr,doldom:jrw,gabojingeo:e|gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:lr|gwangeo:lw,noraemi2:lrjw,mangdung:w|gamseong:rjw,doldom:rjw,bengedom:mjbs,chamdom:bs|sungeo:rjh,ureok:rw,noraemi2:lrjw,samchi:lr,bungjangeo:w|gamseong:rjw,nongeo:lr,sungeo:rjh,bollak:lrj,chamdom:bs,hakkongchi:rj|nongeo:ljw,noraemi2:lrjw,doldom:wjr,bollak:rjl,ureok:lrjw|bengedom:mjbs,busiri:bsg|gamseong:rjw,nongeo:lr,bollak:lrj,bungjangeo:w,ureok:rw|gamseong:rjw,gabojingeo:e,gwangeo:lw,noraemi2:lrjw,nongeo:lr,chamdom:bs,ureok:rw|noraemi2:lrjw,ureok:rw,bungjangeo:w|gwangeo:rw,ureok:rw,noraemi2:lrjw,samchi:lr,bungjangeo:w|gamseong:rjw,godeungeo:lr,noraemi2:lrjw,nongeo:lr,bollak:lrj,sungeo:rjh|gamseong:rjw,doldom:rjw,bengedom:mjbs,chamdom:bs,bollak:lrj,jeongaengi:lrj|gamseong:rjw,nongeo:lr,bollak:lrj,sungeo:rjh|gamseong:rjw,sungeo:rjh,nongeo:lr|gamseong:rjw,gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw|gamseong:rjw,gabojingeo:e,gwangeo:lw,noraemi2:lrjw,nongeo:lr,ureok:rw|gamseong:rjw,gwangeo:lw,doldom:rjw,bungjangeo:w,ureok:rw,chamdom:bs|gamseong:rjw,gwangeo:lw,noraemi2:lrjw,nongeo:lr,sungeo:rjh,ureok:rw|noraemi2:lrjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,ureok:rw,chamdom:bs|gamseong:rjw,nongeo:lr,doldom:rjw,chamdom:bs|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,chamdom:bs,hakkongchi:jr|chamdom:bs,nongeo:lr,ureok:rw,bollak:rjl,noraemi2:lrjw,bungjangeo:w|gamseong:rjw,doldom:rjw,nongeo:lr,bengedom:mjbs,ureok:rw,chamdom:bs|gamseong:rjw,nongeo:lr,dodari2:w,bollak:lrj,sungeo:rjh,hakkongchi:rj|gwangeo:lw,noraemi2:lrjw,mangdung:w,sungeo:rjh,bungjangeo:w,ureok:rw|gamseong:rjw,doldom:rjw,nongeo:lr,bengedom:mjbs,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,dodari2:w,noraemi2:lrjw,bollak:lrj,ureok:rw|chamdom:rjwbs,doldom:jrw,hanchi:lw,bengedom:mjbs,noraemi2:lrjw|gamseong:rjw,noraemi2:lrjw,nongeo:lr,bollak:rjl,bungjangeo:w,ureok:rw|gamseong:rjw,noraemi2:lrjw,ureok:rw|godeungeo:lrj,gamseong:rjw,nongeo:lr,bengedom:mjbs,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,bengedom:mjbs,ureok:rw,bollak:lrj,hakkongchi:rj|sungeo:rjh,ureok:rw,noraemi2:lrjw,samchi:lr,jukkumi:rwj,bungjangeo:w|gamseong:rjw,noraemi2:lrjw,samchi:lr,bungjangeo:w,jukkumi:rw|hongeo:rjw,noraemi2:lrjw,bungjangeo:w,ureok:rw,mineo:lgw,gwangeo:rw|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,ureok:rw,yeolgi:o,chamdom:bs|gamseong:rjw,nongeo:lr,sungeo:rjh,ureok:rw,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bengedom:mjbs,ureok:rw|gamseong:rjw,noraemi2:lrjw,nongeo:l,hakkongchi:rj,ureok:lrjw,doldom:r,busiri:l|gamseong:jr,munuiojingeo:lr,sungeo:wr,jeongaengi:l|gamseong:rjw,gabojingeo:e,ureok:rw,nongeo:lr,bollak:rjl,noraemi2:lrjw|gwangeo:lw,nongeo:lr,samchi:lr,ureok:lr|gwangeo:lw,mangdung:w,bungjangeo:w,sungeo:rjh,ureok:rw|gamseong:rjw,nongeo:lr,ureok:rw,jeongaengi:lrj,hakkongchi:rj|bangeo:bsg,busiri:bsg,nongeo:lr,bollak:rjl|gwangeo:lw,nongeo:lr|gabojingeo:e,gwangeo:lw,nongeo:lr,noraemi2:lrjw,ureok:rw,jukkumi:l|gamseong:rjw,nongeo:lr,noraemi2:lrjw,ureok:rw,bollak:lrj,hakkongchi:rj|bollak:rjl,godeungeo:lrj,bengedom:mjb|bengedom:mjbs,busiri:bsg,gamseong:rjw|gamseong:rjw,gwangeo:lw,nongeo:lr,jeongaengi:lrj,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,noraemi2:lrjw,ureok:rw,bollak:lrj|gamseong:rjw,doldom:rjw,bollak:lrj,ureok:rw|gamseong:rjw,doldom:rjw,bengedom:mjbs,ureok:rw,bollak:lrj,chamdom:bs|ureok:rw,gwangeo:rw,nongeo:lr,mangdung:rj,noraemi2:lrjw,samchi:lr|gamseong:rjw,nongeo:lr,dodari2:w,bollak:rjl,hakkongchi:rj|gwangeo:lw,noraemi2:lrjw,mangdung:w,sungeo:rjh,ureok:rw|gamseong:rjw,godeungeo:lrj,noraemi2:lrjw,nongeo:lr,bollak:lrj,hakkongchi:rj|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:jrl,bengedom:mjbs,ureok:rw|gamseong:rjw,gwangeo:lw,noraemi2:lrjw,dodari2:w,ureok:rw|gamseong:rjw,dodari2:w,noraemi2:lrjw,ureok:rw,bollak:lrj,bungjangeo:w,hakkongchi:rj|gamseong:rjw,gwangeo:lw,noraemi2:lrjw,nongeo:lr,dodari2:w,ureok:rw|noraemi2:lr,boriMyeol:wr,seongdae:w,sungeo:wr|gamseong:rjw,nongeo:lr,bengedom:mjbs,ureok:rw,bollak:lrj|gamseong:rjw,dodari2:w,ureok:rw,chamdom:bs,noraemi2:lrjw,bollak:rjl|nongeo:lr,chamdom:bs,gamseong:rjw,bollak:rjl|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,hakkongchi:jr,chamdom:bs|gamseong:rjw,dodari2:w,bengedom:mjbs,ureok:rw,bollak:lrj,chamdom:bs|gamseong:rjw,nongeo:lr,noraemi2:lrjw,bungjangeo:w,bollak:lrj,ureok:rw|gwangeo:lw,noraemi2:lrjw,mangdung:w,ureok:lr|gwangeo:lw,noraemi2:lrjw,nongeo:lr|noraemi2:lrjw,nongeo:lr|gamseong:rjw,nongeo:lr,doldom:rjw,bollak:lrj,bungjangeo:w,ureok:rw|gamseong:rjw,noraemi2:lrjw,nongeo:lr,ureok:rw|chamdom:bs,bollak:rjl,gamseong:rjw|gamseong:rjw,busiri:bsg,doldom:rjw,bollak:lrj,ureok:rw,chamdom:bs|ureok:rw,nongeo:lr,muneo:l,bungjangeo:w,gwangeo:rw,noraemi2:lrjw|gwangeo:lw,nongeo:lr,samchi:lr,sungeo:rjh|nongeo:lr,gwangeo:rw,samchi:lr,ureok:rw,noraemi2:lrjw,bungjangeo:w|gamseong:rjw,gwangeo:lw,nongeo:lr,dodari2:w,bungjangeo:w,sungeo:rjh,ureok:rw|bengedom:mjs,hanchi:lw,noraemi2:lrjw,dokgasi:mjbs,busiri:bsg,ureok:rw|gwangeo:rw,samchi:lr,jukkumi:rw,noraemi2:lrjw,bungjangeo:w|nongeo:lr,noraemi2:lrjw,bollak:rjw,bungjangeo:w,sungeo:rjh,ureok:rw|gwangeo:lw,noraemi2:lrjw,nongeo:lr,bungjangeo:w,samchi:lr,ureok:rw,yangtae:lr|gamseong:rjw,gwangeo:lw,nongeo:lr,dodari2:w,bollak:lrj,ureok:rw|noraemi2:lrjw,dodari2:w,bollak:lrj,sungeo:rjh,ureok:rw,hakkongchi:rj|gamseong:rjw,godeungeo:lr,noraemi2:lrjw,nongeo:lr,sungeo:rjh,hakkongchi:rj|gamseong:rjw,nongeo:lr,noraemi2:lrjw,ureok:rw|gamseong:rjw,gabojingeo:e,bollak:lrj,bungjangeo:w,ureok:rw|gamseong:rjw,noraemi2:lrjw,gabojingeo:e,dodari2:w,bollak:rjl|gamseong:rjw,noraemi2:lrjw,chamdom:jwr,nongeo:ljw,bollak:rjl,ureok:lrjw,doldom:wjr|gwangeo:lw,noraemi2:jlrw,nongeo:lr,bungjangeo:w,ureok:lr|gamseong:rjw,nongeo:lr,noraemi2:lrjw,dodari2:w,sungeo:rjh,ureok:rw|gamseong:rjw,ureok:rw,bollak:lrj,chamdom:bs|gwangeo:lw,noraemi2:lrjw,nongeo:lr,dodari2:w,yangtae:lr,ureok:rw,sungeo:rjh|gwangeo:lw,noraemi2:lrjw,nongeo:lr,dodari2:w,bollak:lrj,ureok:rw|gamseong:rjw,nongeo:lr,mangsang:rj,bollak:lrj,bengedom:mjbs,hakkongchi:rj|noraemi2:lrjw,mangdung:w,bungjangeo:w,ureok:lr|noraemi2:lrjw,nongeo:lr,bungjangeo:w,ureok:rw|gwangeo:lw,godeungeo:lrj,noraemi2:lrjw,nongeo:lr,dodari2:w,bollak:lrj|doldom:wjr,gamseong:rjw,ureok:lrjw,yeolgi:rj,chamdom:r,sungeo:rjh,noraemi2:lrjw,bungjangeo:w|gwangeo:rw,sungeo:rjh,bungjangeo:w,ureok:rw,nongeo:lr|noraemi2:lrjw,bungjangeo:w|gamseong:rjw,noraemi2:lrjw,bungjangeo:w,ureok:rw|ureok:rw,sungeo:rjh,bungjangeo:w,nongeo:lr,noraemi2:lrjw|gamseong:rw,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,noraemi2:rw,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|noraemi2:rw,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh|noraemi2:rw,nongeo:rwl,boriMyeol:rw,bungjangeo:rw,hwangeo:rl|gabojingeo:rl,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:jr,noraemi2:lr,bollak:lr,bungjangeo:wr,jeongaengi:l|gamseong:jr,munuiojingeo:lr,bollak:lr,bungjangeo:wr|gamseong:jr,munuiojingeo:lr,bollak:lr,seongdae:w|boriMyeol:wr,seongdae:w,sungeo:wr|gamseong:jr,nongeo:wl,bollak:lr|gamseong:jr,nongeo:wl,munuiojingeo:lr,bollak:lr|gamseong:jr,gabojingeo:l,nongeo:wl,munuiojingeo:lr,bollak:lr|gamseong:jr,noraemi2:lr,bollak:lr|gamseong:jr,bengedom:r,godeungeo:rl,nongeo:wl|gamseong:jr,noraemi2:lr,dodari2:wr,hakkongchi:r|gamseong:rw,gwangeo:rw,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bollak:r,sungeo:rh,hwangeo:rl|gamseong:rw,gwangeo:rw,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bungjangeo:rw,sungeo:rh|gamseong:rw,noraemi2:rw,munuiojingeo:rl,boriMyeol:rw,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,nongeo:rwl,munuiojingeo:rl,boriMyeol:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|nongeo:rwl,boriMyeol:rw,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,gwangeo:rw,noraemi2:rw,bollak:r,sungeo:rh,hwangeo:rl|gamseong:rw,gwangeo:rw,bollak:r,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,noraemi2:rw,hakkongchi:r,bollak:r,sungeo:rh,hwangeo:rl|gamseong:rw,noraemi2:rw,gabojingeo:rl,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,gwangeo:rw,noraemi2:rw,gabojingeo:rl,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,gwangeo:rw,noraemi2:rw,nongeo:rwl,munuiojingeo:rl,bungjangeo:rw,sungeo:rh,hwangeo:rl|gamseong:rw,noraemi2:rw,munuiojingeo:rl,hwangeo:rl|dodari2:rw,munuiojingeo:rl,hwangeo:rl|dodari2:rw,ureok:lr,noraemi2:rw,hwangeo:rl|gamseong:rw,dodari2:rw,noraemi2:rw,munuiojingeo:rl,sungeo:rh|gamseong:rw,gwangeo:rw,bollak:r,bungjangeo:rw,hwangeo:rl|gamseong:rw,noraemi2:rw,munuiojingeo:rl,sungeo:rh,hwangeo:rl".split('|');
  const HOW = { r: '릴찌', w: '원투', j: '민장대', l: '루어', s: '잠수찌', b: '구멍찌', m: '목줄찌', h: '훌치기', e: '에깅', g: '지깅', c: '카드채비', o: '외줄' };
  FT.GAETSRC = { name: '해양수산부 갯바위낚시포인트', at: '2022년 말', url: 'https://www.data.go.kr/data/15148580/fileData.do' };
  FT.GAETISLE = "1261886,346616|1261319,343594|1260158,342920|1266432,343271|1267639,342106|1261552,346723|1266639,332387|1263304,372459|1263844,363710|1259712,347999|1281678,348428|1283356,348183|1270141,343195|1260020,346406|1307937,375156|1262155,371823 1262191,371876|1259680,370844|1265243,372568|1262749,347173|1262425,347007|1265092,342993|1271466,346934|1275818,347452|1278114,348627|1261016,351311|1262041,346353|1261107,346494|1260286,345336|1263343,376500|1263669,348622 1263671,348576|1259524,346641|1260226,345646|1264435,358318|1286358,347093|1277851,344302|1250829,341174 1250923,341144|1286962,350974|1260000,347901|1258114,345967|1268562,341519|1262927,332029|1263481,340040|1267787,345371 1267831,345303 1267899,345350|1264212,370499|1259528,347886|1259991,347735|1266382,341229|1270606,344000|1261029,372646|1260572,349343|1260549,346044|1263399,363291 1263514,363492 1263414,363378|1280337,349351 1280457,349247 1280496,349257|1259416,370812 1259519,370750|1266351,341870|1272759,340529 1272924,340633 1272799,340602|1261536,333114|1282413,347953|1267309,335637|1268515,335330|1275592,347482|1261261,350375|1262760,349270|1263500,348985|1258031,346179 1258092,346224|1283643,347967|1286162,347061|1263614,374574 1263652,374439|1264349,364641|1252815,344350|1265606,342339|1265556,342130|1266843,341815|1263866,348606|1263635,346969|1261498,342212 1261642,342276 1261705,342315|1273290,344353|1272744,343792|1269619,343086 1269682,343041|1272223,342108 1272369,342128 1272246,342232|1260266,343426|1260391,343190 1260549,343216|1266177,343387|1266183,371565 1266220,371630|1261073,356562 1261150,356449 1261243,356346 1261299,356368 1261108,356668|1259146,346864|1274915,344122 1275013,344157|1269050,335106|1263298,340106|1272415,344164|1266622,341751|1261625,332958|1286876,350756|1278379,347492|1308929,375473 1309195,375431 1309085,375494|1282649,346462|1282415,346119 1282879,346221 1282800,346348 1282561,346211|1285756,347069|1263813,374356|1263212,375456|1282340,346526 1282426,346524|1263323,364381 1263363,364392 1263338,364432|1252899,343925|1266244,341569 1266284,341459|1265196,341262|1263143,358558 1263258,358589 1263159,358588|1269153,339886|1273211,340071 1273230,340064|1277251,345494|1262623,362764 1262654,362654|1259936,348066|1261027,345552|1260479,344942 1260547,344981|1260150,343604 1260214,343574|1270845,344062|1272613,342127|1278076,345968|1285847,347230|1272997,344405 1273029,344335|1274483,342573 1274552,342468 1274520,342583|1262635,331692 1262714,331619 1262801,331671 1262789,331705|1258466,342171 1258492,342255|1261271,346145|1247489,377690 1247554,377688|1263238,339880|1267902,344619|1275283,342645 1275305,342607 1275327,342698|1261637,351452|1259689,348715|1262736,349703 1262880,349634|1266697,341205|1260326,344840|1262514,355808 1262536,355774|1282989,346393|1270826,343536|1269612,334906 1269640,334894 1269693,334968|1270698,341907 1270753,341877 1270826,341894 1270809,341930 1270762,341959|1263164,372628|1268600,342004 1268726,342089|1264309,363981 1264364,364052|1285457,346289 1285468,346237 1285706,346336 1285854,346401 1285690,346404 1285581,346352|1275592,347706 1275612,347753|1278777,347243|1265131,360364 1265137,360359 1265584,360263 1265421,360525|1276973,345382 1277089,345318|1264429,373746|1265042,341485 1265047,341393|1262959,349294 1263005,349382|1251748,346743|1260572,342250 1260730,342331 1260673,342378|1247279,378390|1262099,349230 1262126,349185 1262127,349210|1263087,375602 1263126,375596|1261695,372094 1261792,372007 1261941,372081|1264083,363646 1264344,363606 1264203,363633|1264330,360790 1264446,360759 1264393,360778|1264001,358129 1264088,358051 1264155,358019 1264235,358198 1264068,358208|1284415,348030|1262784,372634 1262899,372555 1262922,372689|1265513,370582 1265587,370618 1265544,370714|1260420,344595|1264557,372843 1264707,372873|1259669,361261 1259723,361130 1259785,361104 1259916,361106 1259947,361181|1282063,348591|1275045,347553 1275106,347574|1285134,349623|1262407,371771 1262493,371704 1262732,371599 1262547,371813 1262494,371831|1263515,364255|1271523,342039 1271660,342025 1271772,342079 1271535,342053|1270339,344211 1270514,344297 1270366,344283|1259248,346698|1266802,341408 1266826,341484|1273159,340585|1281684,347026 1281730,346970 1281949,346871 1281992,346899 1281753,347113 1281685,347068|1260487,342525 1260541,342572 1260551,342722|1257065,376052 1257195,376044 1257259,376131|1262576,362957 1262636,362925 1262693,363026|1277888,344128 1277987,344096 1278058,344084 1278080,344172 1278095,344249 1278054,344284|1263892,374026 1263941,374008|1275939,345971 1276059,345888 1276149,345924 1276069,346041 1275964,346001|1272826,340349|1287404,347904|1278182,344971 1278211,344762 1278250,344845|1282287,346318 1282355,346288|1263353,372630 1263483,372598|1261013,371664 1261092,371657 1261145,371813 1261048,371820|1265351,371143 1265380,370937 1265397,370977 1265407,371112|1264383,358006 1264488,358100 1264400,358058|1268392,343090 1268547,343063 1268824,343103|1259752,371869 1259818,371870 1259923,371951 1259815,371944|1263701,363353|1268244,343524|1267732,341958|1277700,345316|1246773,378135 1246798,378017 1246830,377987 1247024,378049 1246797,378223|1267505,341878 1267612,341775|1263799,371058 1263947,371074 1263901,371157 1263803,371142|1262196,359980 1262215,359878 1262371,359829 1262398,359829 1262408,359936 1262400,359971 1262243,360019|1277937,344601 1277941,344536 1278169,344512 1277966,344824|1264350,374220 1264425,374211|1262494,349526 1262521,349615|1262911,371740 1262948,371649 1263209,371573 1263246,371616 1263121,371717 1262939,371750|1269486,335229 1269621,335172 1269714,335150 1269581,335232|1260481,366720 1260509,366680 1260547,366680 1260746,366703 1260815,366724 1260896,366825 1260864,366902 1260826,366920|1260954,350480 1261066,350514|1262469,350062 1262597,350068|1259960,353567 1260600,353624 1260603,353648 1260575,353725 1260538,353755 1260423,353736|1260124,353398 1260140,353318 1260307,353349 1260415,353468|1262675,343795|1264081,374124 1264147,374204|1264002,348436 1264049,348491|1272345,342368 1272607,342307 1272622,342389 1272624,342454 1272566,342517 1272433,342478|1280737,349102 1280828,348970|1260923,342683 1261155,342576 1260937,342776|1280872,348281|1258565,346283 1258598,346113 1258620,346058 1258691,346136 1258677,346173 1258642,346233|1262836,343890|1261389,352928 1261421,352778 1261443,352703 1261529,352833 1261517,352889 1261411,353000|1260882,343116 1260968,343020|1261272,349548|1260711,362279 1260824,362312 1260750,362309|1264395,357401 1264497,357304 1264523,357288 1264579,357350 1264483,357481|1263659,358466 1263682,358461 1263728,358465 1263866,358562 1263676,358529|1258896,347367 1258927,347478 1258916,347664|1284474,347094 1284524,347045 1284674,347083 1285142,347350 1284668,347394|1262668,331220 1262690,331124|1260976,350000 1261071,349935 1261011,350081|1260255,342306 1260368,342218|1263281,339352 1263287,339298 1263305,339302 1263282,339352|1264017,375306 1264044,375284 1264080,375263 1264380,375461 1264274,375459|1261219,348813|1250835,340754 1250952,340632 1251229,340471 1251356,340479 1251397,340506 1251430,340543 1251231,340873 1251116,340918 1251037,340948 1250980,340963|1286630,350599|1282834,347549 1282926,347478 1283069,347515 1283085,347558 1282943,347630 1282862,347590|1271331,342165|1251966,347201 1252119,347136 1252007,347243|1259179,342600 1259231,342442 1259268,342364 1259338,342326 1259539,342447|1261439,342657 1261557,342541 1261825,342537 1261824,342627 1261683,342672 1261504,342662|1275258,346027 1275399,345961 1275586,345899 1275710,345906 1275659,346133 1275520,346274 1275335,346246|1273483,342847 1273906,342782 1274028,342901 1273994,342961 1273965,342976 1273512,342955 1273484,342877|1264738,343788|1280321,349588|1281764,345594 1281773,345589 1281828,345569 1281877,345622 1281900,345692 1281886,345724|1263338,348182 1263473,348149 1263590,348137|1254628,342125 1254655,342062 1254691,342034 1254911,342018 1254894,342074 1254722,342146|1273843,340600 1273848,340540 1273856,340533 1273980,340555 1273983,340572 1273957,340589 1273865,340628|1286000,351376|1270913,345965 1271103,345964 1271077,346025|1283392,346644 1283431,346457 1283445,346421 1283562,346390 1283768,346348 1283812,346406 1283766,346453 1283481,346615 1283431,346636|1294497,368229|1294697,367807 1294721,367758 1294786,367678|1294726,367187 1294747,367042 1294778,366994 1294774,367271 1294762,367331|1292391,373886".split('|').map((l) => l.split(' ').map((p) => p.split(',').map((v) => v / 1e4)));
  let L = null; const mix = FI.map((s) => s.split(',').filter(Boolean).map((q) => { const [id, h] = q.split(':'); return { id, how: [...(h || '')].map((c) => HOW[c]) }; }));
  FT.gaet = () => L || (L = ROW.split('\n').map((l, i) => { const [n, r, la, lo, d, b, t, f, a] = l.split('|'); return { k: i, n: n.replace('*', ''), boat: n.endsWith('*'), reg: REG[r], la: la / 1e4, lo: lo / 1e4, dep: d.split('~').map(Number), bot: BT[b], tide: TD[t], fish: mix[f], a }; }));
  const ms = new Map(), ma = new Map(), by = (m, k, f) => { if (!m.has(k)) m.set(k, FT.gaet().filter(f)); return m.get(k); };
  FT.gaetOf = (id) => by(ms, id, (p) => p.fish.some((f) => f.id === id)); FT.gaetIn = (a) => by(ma, a, (p) => p.a === a);
  /* 어종이 많이 낚이는 섬과 갯바위 이름 */
  FT.gaetRegs = (id, n) => { const m = new Map(); FT.gaetOf(id).forEach((p) => m.set(p.reg, (m.get(p.reg) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]).slice(0, n || 5); };
  /* 섬이나 갯바위 이름 하나: 한가운데와 넓이 */
  let RG = null; FT.gaetReg = (n) => { if (!RG) { RG = new Map(); FT.gaet().forEach((p) => { let r = RG.get(p.reg); if (!r) RG.set(p.reg, r = { n: p.reg, l: [], b: [180, 90, 0, 0] }); r.l.push(p); const b = r.b; b[0] = Math.min(b[0], p.lo); b[1] = Math.min(b[1], p.la); b[2] = Math.max(b[2], p.lo); b[3] = Math.max(b[3], p.la); }); RG.forEach((r) => { r.la = (r.b[1] + r.b[3]) / 2; r.lo = (r.b[0] + r.b[2]) / 2; r.a = (r.l.find((p) => p.a) || {}).a || ''; }); } return n ? RG.get(n) : [...RG.values()]; };
  FT.gaetFind = (t) => { t = String(t || '').replace(/\s+/g, ''); if (t.length < 2) return []; const hit = (n) => n.replace(/\s+/g, '').includes(t); return FT.gaetReg().filter((r) => hit(r.n)).slice(0, 3).concat(FT.gaet().filter((p) => hit(p.n)).slice(0, 4)); };
  FT.depText = (p) => { const [a, b] = p.dep; return a == null || isNaN(a) ? '' : b == null || a === b ? `수심 ${a}m` : `수심 ${a}~${b}m`; };
  const ROW = `차돌이|0|346616|1261886|2.1~5|0|0|0|w8
백미도 부근 갯바위|1|343594|1261319|2.4~3.2|0|1|1|s1
하조도 물치끝*|2|342920|1260158|0.1~3|0|1|2|s1
노랑섭날 갯바위|3|340731|1250881|3~9.7|0|1|3|w9
대국흘도 갯바위|3|341174|1250829|6~11.6|0|1|3|w9
칠암각 갯바위|4|343271|1266432|3.6~4.6|1|1|4|s2
육산리 해변|5|344283|1270366|1.2~1.6|2|1|5|s4
내항도|6|342232|1272246|0.1~2.5|3|1|6|s4
신수도 남쪽 갯바위(구 초소)|7|348894|1280805|0.2~0.6|0|1|7|s7
용머리|8|346871|1281949|0.4~3|3|2|8|s8
코끼리바위 갯바위|9|375403|1308471|3.5~5|0|3|9|e8
북측 끝단 갯바위|10|366920|1260826|4~7|4|2|10|w3
대모도 북곧말 갯바위|11|342106|1267639|2.7~5|5|4|11|s2
라마다호텔 앞 해안도로 좌측|12|335193|1265175|1.5~2|0|5|12|j1
황우리해안 갯바위|13|332381|1265483|0.6~7.9|0|1|13|j2
도달바위 인근|14|346884|1251834|2.9~4.5|0|6|14|w8
외마도 상단|15|342125|1254628|10.5~14|0|0|15|w9
죽항 담추서|16|342576|1261155|3.9~8.2|6|0|16|s1
득량도 좌측|17|345965|1270913|1.8~3.5|3|7|17|s4
발막금|0|346723|1261552|0.1~2|7|0|0|w8
대이작도 오형제바위|18|371813|1262547|3~5|4|0|18|w1
내나로도 구룡마을 갯바위|19|345437|1274537|1.5~2.4|3|8|19|s4
비양도 북측 큰여|20|334117|1262238|0.1~1.6|8|5|20|j3
방두곶 좌측 갯바위|21|334346|1269291|0.9~4.1|0|5|21|j4
가막코지 갯바위|22|332387|1266639|0.2~1.2|0|5|22|j2
대청도 기름아가리(기름바다)|23|378066|1246944|1.9~2.4|2|9|23|
대청도 지두리해변 갯바위|23|378223|1246797|1.4~2|8|9|24|
마바위|24|372689|1262922|1.2~1.9|2|5|25|w1
분모골|24|372459|1263304|1.3~3|9|10|25|w1
항도(목섬) 부근|24|372555|1262899|1.2~2|2|10|26|w1
대이작도 토끼바위 부근|18|371599|1262732|3~5|4|0|18|w1
굴업도 해수욕장 북쪽 갯바위|25|371945|1259837|1.8~2.5|10|10|27|w1
국화도 도지섬 부근|26|370545|1265498|2.3~4|3|0|28|w2
대난지도 도끝이 부근|27|370443|1264495|1.7~3|3|11|29|w2
원산도 개간지|28|363710|1263844|1.8~2.3|7|12|30|w4
삽시도 촛대바위|28|363291|1263399|3~3.4|8|0|31|w4
호도 안통|29|362957|1262576|2.2~3|3|13|32|w4
어청도 등대 부근|30|361261|1259669|3.8~5.2|3|5|33|w5
비안도 제방|31|357350|1264579|1.5~2|6|12|27|w5
말도 단도 부근|32|358558|1263143|6.4~8|8|14|34|w5
무녀도 구마을 백사장 부근|33|358006|1264383|1.6~1.9|11|12|27|w5
하왕등도 코구렁|34|356368|1261299|6~10|5|0|35|w6
위도 모여 부근|34|355982|1262581|8~12|3|15|36|w6
비금도 계남서 부근|35|347999|1259712|1.7~3|3|16|37|w8
금오도 학동마을 이장바위|36|345016|1277531|2~2.3|3|17|38|s5
안도 벼락바위|36|344762|1278211|3.3~4|0|17|39|s5
상사량도 한탄여 부근|37|348272|1281829|7~9|12|18|40|s7
상사량도 옥바위 부근|37|348428|1281678|6.5~8.1|4|19|41|s7
대송끝 곶부리|38|346526|1282340|2.8~4|5|20|42|s8
야포마을 갯바위|38|346348|1282800|1.1~1.5|3|20|42|s8
낮은목 부근 갯바위|38|346214|1282726|6~7.7|0|20|43|s8
총바위 부근|38|346318|1282287|7.1~7.6|3|20|42|s8
풍화리 남서측 곶부리|39|348183|1283356|1.9~2.6|3|0|44|s8
비진도 노루여 들머리 부근|40|347045|1284524|7.5~8.2|3|0|42|s8
대매물도 동섬치|40|346401|1285854|2.6~4.7|4|0|45|s8
대매물도 촛대바위 부근|40|346327|1285657|5.1~5.8|3|0|46|s8
소매물도 마을 서측 갯바위|40|346289|1285457|2.6~3.5|1|0|47|s8
덕포 초소밑 갯바위|41|349106|1287201|1.5~2|0|0|48|s9
장승포 나래바위|41|348656|1287393|2.4~3.1|3|0|48|s9
얼굴바위 앞|42|376044|1257195|1.5~2.4|0|21|49|w1
모이도 갯바위|42|376441|1257177|0.2~0.9|0|21|49|w1
모래 채집장|43|374983|1264402|1.3~2|3|5|50|w1
잠진도 연륙교|43|374204|1264147|0.5~0.8|0|10|51|w1
할미할아비 바위|44|365015|1263311|3.5~3.7|11|1|52|w3
망재|45|364381|1263323|0.4~0.9|11|22|52|w3
장삼포 해변 남측 갯바위|45|364155|1263623|0.4~0.9|11|22|52|w3
소도 갯바위|45|363981|1264309|0.3~1.8|2|22|53|w4
소여자도 갯바위|46|347574|1275106|0.4~1.1|3|13|54|s5
동남측 첫번째 곶부리|10|366724|1260815|2.2~5|0|2|10|w3
작은철탑부근 묘지 아래 갯바위|47|360344|1265478|1.4~2|11|1|55|w5
치섬 북측 갯바위|47|360394|1265254|1.2~2|11|1|56|w5
작은 철탑 북측 갯바위|47|360383|1265407|0~0.4|0|1|56|w5
장구섬 서측 갯바위|47|360451|1265396|0~1|0|1|56|w5
장재여 부근 갯바위|48|353604|1260070|13.9~14|0|5|57|w7
검은바위 갯바위|49|352833|1261529|1.4~1.5|0|5|58|w7
소안도 돈암각 부근 갯바위|50|341459|1266284|5.5~6.1|3|9|59|s2
송곡리 호안로 갯바위|51|343458|1267870|1.5~2.1|4|9|60|s2
덕구미 부근|51|343419|1268989|8.5~9|1|9|61|s2
가인항 양식장 부근 갯바위|51|343146|1268658|4.6~5|3|9|62|s2
월양항 부근 제방|51|343090|1268392|1.8~2.5|1|9|63|s2
청산도 항도 제방 부근 갯바위|11|341861|1269198|8.5~8.7|7|4|64|s2
청산도 노랑바위|11|341510|1269084|8.2~10.3|3|4|65|s2
우두마을 곶부리|52|344416|1271021|2~3.5|3|13|66|s4
대이작도 유곶 부근|18|371704|1262493|3~5|4|0|18|w1
금곡 해수욕장 북측 갯바위|53|343086|1269619|3~3.9|8|1|67|s2
생일도 목섬|53|343195|1270141|0.1~1.2|0|1|67|s2
외항도|6|342108|1272223|9.2~10|3|1|6|s4
월전포 동측 갯바위|54|346991|1277859|0~0.4|3|1|68|s5
서상리 갯바위|55|347928|1278346|0.5~1|0|1|69|s5
의자여|8|346958|1281768|2~5|3|2|8|s8
개도 서측 갯바위|56|346406|1260020|0~4|3|0|70|w8
등대포인트|8|347113|1281753|3.3~5|3|2|8|s7
태하 갯바위|9|375156|1307937|5~9.5|0|0|71|e8
딴바위 갯바위|9|375473|1308929|3.9~4.6|0|0|72|e8
대서리 갯바위|57|339659|1262928|2.8~5|0|5|73|s3
삼우골 서측|58|351016|1285420|0.6~1.1|3|1|74|s9
고두말 근처바위|59|351551|1291773|0.1~0.3|0|23|75|s10
소청도 예동항 동쪽 갯바위|23|377688|1247554|3.6~4.1|13|9|23|
승봉도 부채바위|18|371728|1263034|1~1.8|3|16|32|w1
소야도 뒷장불|60|372243|1261592|1.2~1.5|2|24|76|w1
소이작도 돌살부리 부근|18|371876|1262191|1.2~1.8|3|0|32|w1
소이작도 간뿌리 부근|18|371823|1262155|1.1~1.8|10|0|77|w1
문갑도 문갑해수욕장 갯바위|61|371813|1261145|2.2~4.7|10|9|32|w1
백아도 기차바위 부근|25|370844|1259680|2.3~3.8|3|9|27|w1
신지도 대량곶 부근 갯바위|62|372568|1265243|1.8~2.5|3|5|78|w1
십이동파도 땅콩여|31|360019|1262243|9~18|4|25|79|w5
십이동파도 등대섬 덜컥바위|31|359878|1262215|19.7~21|4|25|80|w5
말도 등대 부근 갯바위|32|358588|1263159|11.8~13|8|26|34|w5
방축도 북동쪽 곶부리|32|358562|1263866|6.7~8|10|27|81|w5
무녀도 남들포인트|33|358019|1264155|2~2.5|10|12|27|w5
가파도 남측 갯바위|63|331619|1262714|1.5~2|0|5|82|j3
장군바위 부근 갯바위|63|331124|1262690|2.5~6.8|0|5|82|j3
병풍바위 우측|14|346676|1251847|2.9~3.7|0|6|14|w8
주전자바위 인근|14|346829|1251783|12.1~13.5|0|6|14|w8
백아도 목가지 부근|25|370750|1259519|2.1~3|0|9|27|w1
석화굴 인근|14|347106|1251996|1.1~15.2|0|6|14|w8
공작새바위 하단|14|346954|1252127|3.6~4.9|0|6|14|w8
남대문 부근|15|342054|1254825|8~9.5|0|0|15|w9
등대 밑 부근|15|342146|1254722|10.5~14|0|0|15|w9
솔섬|64|348622|1263669|0.2~0.3|3|28|83|w8
정주도|64|348137|1263590|3.2~6.6|3|28|83|w8
월래경로당 앞|65|347173|1262749|1.2~3|3|29|84|w8
시하도|65|347007|1262425|3.1~4.4|0|29|84|w8
석호앞들|65|346455|1262680|0.3~0.4|3|29|84|w8
상하죽도 교량 부근|66|342517|1259260|0.3~0.9|0|30|85|s1
동거차 수영장|66|342364|1259268|1.9~3.2|0|30|85|s1
간암여|16|342315|1261705|17.6~23.5|0|31|16|s1
오리똥여 부근|67|339298|1263287|2.1~6.9|0|32|86|s3
염도 우측|67|339740|1263090|0.4~1.9|0|32|86|s3
울산소바위|68|354863|1294386|0.1~1.8|14|24|87|e1
용주마을 부근|69|347189|1276365|1.3~3.4|3|33|88|s5
추포도 남측 갯바위|67|339858|1263212|3~17.1|0|32|86|s3
양도|70|342993|1265092|0.5~3.1|0|9|89|s2
방산리 해안|71|344384|1266969|0.7~0.8|3|10|90|s2
고마도 서측 해안|71|344135|1267007|0.5~0.7|3|10|90|s2
가우도 출렁다리 근처|72|345350|1267899|0~2|3|10|91|s2
가우도 남측 갯바위|72|345303|1267831|0~2|3|10|91|s2
장환마을하단|17|345576|1270025|1~1.4|3|7|17|s4
신흥 부근|17|345879|1271435|1.2~1.9|3|7|17|s4
득량도 우측하단끝|17|345964|1271103|1.4~3.1|3|7|17|s4
연동부근해안|73|346934|1271466|0.1~0.2|3|10|92|s4
달금골 동측|74|345121|1274070|0.5~2.7|3|8|93|s4
둔병도 동측|75|346274|1275520|4.1~11.3|0|34|94|s5
상화도 서측|75|345971|1275939|1.2~8.5|8|35|94|s5
이천리갯바위 끝|46|347452|1275818|0.2~1|3|13|54|s5
한려주유소 앞|76|349503|1278822|0.1~6.5|0|36|95|s7
유포마을 부근|76|348627|1278114|0~3.1|4|36|95|s5
손죽 서측|77|342847|1273483|9.1~12.7|3|37|96|s4
목난개 갯바위|3|340714|1250981|4.5~7.6|0|1|97|w9
소거문 동측|77|342901|1274028|6.8~9.9|3|37|96|s4
소평도 서측 홈통|78|342573|1274483|12.6~18.3|0|38|96|s4
첫곶부리 갯바위|79|340568|1273861|12.3~19.6|0|39|88|s6
민머리|49|352703|1261443|0.4~0.4|3|40|98|w7
어유미도|80|351311|1261016|1.4~5|2|1|99|w7
대식도 갯바위|81|349294|1262959|0.4~1.9|2|1|100|w8
고이도 북측 끝단여|81|349703|1262736|0~2|4|1|100|w8
나룻구지|81|350179|1261149|0.8~1.7|4|1|100|w7
오징어바위|81|349634|1261331|1.1~1.4|3|1|100|w8
선유도 남도 갯바위|33|358051|1264088|3~4.2|10|0|27|w5
우이산 철탑 아래|82|347610|1261413|0~1.1|4|1|101|w8
소래등대 밑|83|346179|1258031|4.4~5|0|0|102|w8
송도 남측 갯바위|83|346136|1258691|1.5~5.4|7|0|103|w8
진섬 갯바위|0|346353|1262041|0.9~1.2|7|0|0|w8
가세 섬|0|346494|1261107|1.9~2.9|4|0|0|w8
깊은기미|56|345336|1260286|0~6.4|4|0|70|w8
당도 안통|2|343216|1260549|0~0.2|0|1|2|s1
장산넘어 어장줄 자리|2|342378|1260673|0.5~3.7|3|1|104|s1
큰여|3|340512|1251186|10.6~16.9|3|1|105|w9
물성밑 갯바위|3|340543|1251430|3.8~4.2|0|1|3|w9
입파도 동남측 돌출부|26|370977|1265397|1.2~2|2|0|106|w2
호도해수욕장 갯바위|29|362925|1262636|1.5~2.2|0|13|32|w4
십이동파도 똥섬|31|359829|1262398|7.6~8.1|1|25|107|w5
위도 용멀 갯바위|34|356159|1262760|9.7~12|3|15|36|w6
민머루해수욕장 앞 갯바위|84|376500|1263343|0~2|4|1|108|w1
에게이 서측 갯바위|47|360364|1265131|1.3~1.7|11|1|56|w5
대모도 동리말 갯바위|11|342004|1268600|14.6~16|4|9|11|s2
삼호제 북측|64|348576|1263671|0.2~0.3|3|28|83|w8
낭도산 남측|75|346170|1275577|4.3~8.1|1|34|94|s5
덜섬사이 골창여|79|340549|1273878|1~14.5|0|39|88|s6
마당여 갯바위|81|349185|1262126|0~2.5|8|1|100|w8
옥도 동쪽 곶부리|2|343574|1260214|1.7~4.6|15|1|2|s1
얼굴바위|8|346899|1281992|3~5|3|2|8|s8
덕적도 큰이마/ 작은이마|60|372118|1261241|1.2~1.6|10|24|109|w1
장자도 연륙교 부근|33|358129|1264001|1.7~2.5|11|0|27|w5
쌀썩은여 갯바위|48|353361|1260214|0.1~0.3|0|5|110|w7
손죽 동측|77|342872|1273712|14.9~15.4|3|37|96|s4
동측 갯바위|79|340566|1273973|0.4~0.6|0|39|88|s6
덕적도 밭지름해수욕장 갯바위|60|372146|1261478|1.7~1.9|4|24|109|w1
연도 자갈밭|30|360778|1264393|1.9~2.3|7|13|111|w4
안도 서고지 북쪽 제방 끝|36|344824|1277966|3.1~5|3|17|39|s5
보길도 동쪽 곶부리|50|341488|1266162|5.7~8|4|9|65|s2
장곳 갯바위|45|364123|1263700|0.4~0.9|2|22|52|w3
시목해수욕장 부근 갯바위|35|346641|1259524|2.1~3|1|16|112|w8
소매물도 남쪽 취끝|40|346237|1285468|3.4~4.1|1|0|113|s8
개야 사수건 등대|47|360349|1265344|2~4|11|1|55|w5
무인등대 부근|51|343166|1267939|6~14.3|3|9|61|s2
거문도 배치바위 부근|85|340064|1273230|16~20|0|14|114|s6
검멀레해수욕장 좌측갯바위|86|334968|1269693|1.4~2|0|5|21|j4
신양포구 갯바위|21|334328|1269167|0~0.8|0|5|21|j4
논짓물 주변|13|332366|1263901|5~10|2|1|13|j2
산이물|63|332070|1262917|0.4~2.2|7|5|82|j3
가파도 제단 밑 갯바위|63|331671|1262801|0.2~0.5|0|5|82|j3
화단도|16|342212|1261498|0.5~18.2|0|31|16|s1
신양리 갯바위|67|339407|1263162|2.2~2.5|0|32|86|s3
지죽도 북측|74|344405|1272997|2.1~9|1|8|93|s4
낭도 터미널 앞|75|346041|1275387|1.1~1.8|0|34|94|s4
알매섬|87|341959|1270762|3.1~8.2|0|41|115|s2
소거문 해안|77|342824|1273930|8.4~10.4|3|37|96|s4
노루섬 갯바위|79|340600|1273843|0.6~14.3|0|39|88|s6
파장여|56|345646|1260226|4.3~6.1|16|0|70|w8
수옥도 갯바위|2|342722|1260551|0.8~1.6|12|1|2|s1
성건여|3|340754|1250835|1.3~5.2|0|1|3|w9
여계마을 해안 갯바위|55|348193|1278237|0.2~1.3|0|1|69|s5
잘푸여 갯바위|7|348970|1280828|0.5~1|0|1|7|s7
용머리|88|347330|1284886|4.6~6.2|2|1|116|s8
하추자도 양식장 앞 해안|57|339501|1263029|5.4~8|0|5|73|s3
오토캠핑장 앞|89|349555|1283303|0.5~0.8|3|19|117|s8
한숨자리 인근|90|346410|1283579|3.9~8.4|0|42|118|s8
빗바위 근처|91|345692|1281900|11.6~11.8|8|43|119|s8
지도 서측 해안길 끝|92|349087|1284644|3.5~4.4|0|0|120|s8
입파도 북동측 끝단|26|371112|1265407|2.2~4.1|2|0|106|w2
풍도 남쪽 마을 부근|27|371074|1263947|1.3~2.1|16|9|27|w2
원산도 용뿌리 갯바위|28|363646|1264083|1.1~1.6|4|12|30|w4
외연도 서측 갯바위|29|362279|1260711|1.6~3|17|0|107|w4
어청도 불탄서 부근|30|361130|1259723|3.4~5|0|5|121|w5
신시도 북단 곶부리|33|358318|1264435|2.7~4|11|12|122|w5
금오도 용두 갯바위|36|345382|1276973|17~19|3|17|123|s5
하사량도 말목섬 부근|37|348006|1282269|2.8~3.6|18|19|124|s7
양판구미 일대|38|346119|1282415|12~15|3|20|42|s8
매암말 부근 갯바위|39|347827|1284343|3.5~4.1|0|0|125|s8
여차 남쪽끝 갯바위|93|347093|1286358|8.5~10|0|0|126|s9
예구마을 제방 끝 갯바위|93|347998|1287147|1~1.4|3|0|127|s9
조각공원 서측 갯바위|94|375284|1264044|1.5~1.7|3|1|128|w1
영종도 남측제방 초소|43|374211|1264425|0.5~3.1|3|10|53|w1
동굴 우측|79|340611|1273894|0.2~0.8|0|39|88|s6
산분령 앞 마동도|95|349351|1280337|0.1~2.2|0|44|129|s7
구들빗등|96|347516|1282991|4.3~4.5|0|23|130|s8
북바위 근처|96|347509|1282896|0.5~1.5|0|23|130|s8
십리골마을 동측 갯바위|90|346484|1283621|9.7~15.8|0|42|118|s8
소쿠리강정 갯바위|90|346389|1283677|7.9~10.7|0|42|118|s8
붉은바위|91|345689|1281890|11.6~11.8|8|43|119|s8
귀신여|91|345584|1281792|14.5~15.9|0|43|119|s8
구도 남단|16|342615|1261776|3.3~11.7|0|45|16|s1
북동쪽 홈통|79|340623|1273872|0.3~0.8|0|39|88|s6
절리서 근처 갯바위|97|344302|1277851|1.1~1.5|0|46|131|s5
농바위 끝|96|347515|1283069|3.6~6.3|0|23|130|s8
대청도 사탄동해변 갯바위|23|378135|1246773|1.7~2.2|8|9|132|
소이작도 해군기지 부근|18|371771|1262407|1.5~2|4|0|26|w1
복여|3|340714|1251240|4~4.1|0|1|3|w9
제부도 소방서 앞|98|371630|1266220|1~1.3|3|5|133|w1
풍도 채석장 남측|27|371058|1263799|4~6|0|9|27|w2
삽시도 면삽지|28|363378|1263414|2.1~3.7|8|0|31|w4
어청도 한우담 부근|30|361181|1259947|1.8~3|2|5|33|w5
대양화 제방|39|348304|1283722|1.1~1.5|3|0|44|s8
대매물도 설풍자리|40|346352|1285581|5~5.6|1|0|134|s8
삼목수문|43|374987|1264726|2.1~2.9|3|5|135|w1
대곡리 남쪽 양식장 배수구 부근|51|343522|1268430|1.2~1.5|3|9|136|s2
큰아끈여 갯바위|63|331692|1262635|0.4~0.6|0|5|82|j3
오동여 부근|15|342101|1254665|10~16|0|0|15|w9
증도리 북측|65|346303|1262804|0.1~0.6|3|29|84|w8
동거차 상송도|66|342454|1259304|2~3.4|0|30|85|s1
독거 동쪽 선창|16|342537|1261825|12~12.3|3|45|16|s1
신대산전망터 앞|67|339537|1263415|1.1~2.1|0|32|86|s3
낭도산 동측|75|346133|1275659|10~17.5|1|34|94|s5
황제도 등대 밑|87|341930|1270809|4.1~6.9|0|41|115|s2
잔거리 서측|77|342954|1273712|2.9~9.6|3|37|96|s4
덜섬 끝바리 부근|79|340540|1273848|0.1~13.8|0|39|88|s6
녹섬 갯바위|3|340471|1251229|1.7~4.6|3|1|137|w9
신여|3|341144|1250923|7.5~14.2|0|1|3|w9
삼선암 갯바위|9|375494|1309085|2~3.1|0|0|138|e8
합포마을 남측|58|350974|1286962|0.1~1.7|3|1|74|s9
대청도 독바위|23|378049|1247024|7.6~8|2|9|23|
덕적도 정자바위|60|372317|1261654|1.7~2|4|24|109|w1
비금도 큰당두리 갯바위|35|347901|1260000|1.4~2.1|4|16|139|w8
청산도 장기미 해변길 갯바위|11|341560|1269001|1.7~2.3|18|4|65|s2
닭섬(*화원 마리나 포인트)|65|346759|1262511|1.6~3.4|0|29|84|w8
쇠소깍 해수욕장 우측 갯바위|22|332504|1266266|0.1~1.5|2|5|22|j2
낭도 해안|75|346012|1275508|1~3|0|34|94|s4
소마도|87|342039|1271523|5.4~22|0|41|115|s4
모상개 돌섬|7|348435|1280778|1.2~4.8|3|1|69|s7
목섬 갯바위|90|346636|1283431|6~7.1|0|42|118|s8
비안도 남쪽 직벽지대|31|357288|1264523|5~8|11|12|140|w5
큰밭 갯바위|83|345967|1258114|10.1~11.2|19|0|141|w8
쌍굴 근처 갯바위|79|340555|1273980|0.6~0.7|0|39|88|s6
철탑밑 갯바위|97|344611|1278046|2.3~3.6|0|46|131|s5
소룡단 갯바위|97|344084|1278058|0.2~1.6|0|46|131|s5
서측 끝단 갯바위|10|366720|1260481|3.1~7.2|4|2|10|w3
발전소 아래 갯바위|47|360330|1265520|1.4~1.7|11|1|55|w5
에게이 등대 남측 갯바위|47|360359|1265137|1.3~1.7|11|1|55|w5
장골 갯바위|47|360426|1265436|0.2~0.3|0|1|56|w5
쌀썩은여 좌측부근 갯바위|48|353349|1260307|0.4~5.3|3|5|142|w7
동거차 해수욕장|66|342326|1259338|2.7~5|0|30|85|s1
보길도 장항각 부근 갯바위|50|341524|1265798|4.8~5.4|4|9|143|s2
도트럼끝 부근|51|343098|1268725|2.8~3.6|3|9|62|s2
침몰선 갯바위 포인트|11|341519|1268562|1.7~2.3|1|4|65|s2
거문도 녹산곶 등대 부근|85|340633|1272924|13.1~15.3|20|14|144|s6
내나로도 덕흥해수욕장 갯바위|19|345236|1274670|2~3.4|3|8|145|s4
외나로도 부채바위|19|344157|1275013|5.4~6|3|8|145|s4
비양도 코끼리바위 부근 갯바위|20|334087|1262224|0.1~0.9|8|5|20|j3
비양도 등대부근|86|335150|1269714|0~2.5|0|5|21|j4
표선해비치해수욕장 좌측 갯바위|21|333320|1268477|0.4~2|2|5|21|j4
중문단지 축구장 밑 갯바위|13|332334|1264328|10.5~14.6|0|1|13|j2
송악산 올레길 갯바위|63|332029|1262927|0.4~2.2|7|5|82|j3
방구서 우측 부근|14|346748|1251965|3.5~4.7|0|6|14|w8
단오도 우측|14|346868|1251811|3~9.7|0|6|14|w8
방군여 좌측|15|342018|1254911|7~19|0|0|15|w9
횡간도 우측 끝|67|340040|1263481|3.8~6.2|21|32|86|s3
복도 갯바위|72|344505|1267509|1.2~3.4|4|10|91|s2
가우도 북측 갯바위|72|345371|1267787|0~2|3|10|91|s2
남생리 부근|17|345042|1271190|0.3~0.6|0|7|17|s4
성두도 남측|74|345113|1274251|0.9~2.8|3|8|93|s4
낭도 해안가 옆|75|346023|1275576|1~3|0|34|94|s4
사도 해안길|75|345899|1275586|0.7~5.9|0|47|94|s4
검은모래해변 부근|69|347808|1277488|0.4~1.2|0|33|88|s5
황제도 남단|87|341877|1270753|6.2~17.1|0|41|115|s2
손죽 해수욕장|77|342879|1273541|2.4~2.8|3|37|96|s4
소평도 남서측|78|342566|1274491|12.3~18.3|0|38|96|s4
절밑 갯바위|79|340595|1273880|2~4.7|0|39|88|s6
큰내기 우측 갯바위|49|352952|1261403|0~2|0|5|58|w7
고래미|80|350569|1260581|2~2.8|0|1|99|w7
사근마을 곶부리|82|347870|1260877|0~4.1|3|1|146|w8
해안길 우측|75|345960|1275412|2.6~4.9|0|34|94|s4
궁항갯바위 부근|46|347753|1275612|1.1~2.6|3|13|54|s5
기둥바위 인근|14|346746|1251813|1.3~4.5|0|6|14|w8
모도 우측 섬 부근|14|347183|1252034|0.2~3|0|6|14|w8
공작새바위 상단|14|346991|1252125|0.4~7.5|0|6|14|w8
국도 상단|15|342074|1254894|7~10|0|0|15|w9
녹섬 우측|15|342032|1254771|13~16|0|0|15|w9
입파도 북서측 끝단|26|371143|1265351|1.4~3|2|0|106|w2
입파도 남측 곶부리|26|370937|1265380|3.7~5|2|0|106|w2
대난지도 해수욕장 갯바위|27|370499|1264212|1.5~2.2|2|11|29|w2
소난지도 서쪽 갯바위|27|370383|1264412|1.5~2.4|0|11|29|w2
삽시도 거멀너머해수욕장 부근|28|363492|1263514|1.3~2.2|8|0|31|w4
녹도 동두말 부근|29|362654|1262654|3~5|2|13|147|w4
어청도 농배|30|361198|1259859|3~4.5|3|5|148|w5
어청도 시목서 부근|30|361104|1259785|3.7~5|0|5|121|w5
십이동파도 벌린여|31|359829|1262371|4.7~6|1|25|79|w5
비안도 북서쪽 떨어진여 부근|31|357401|1264395|5.1~5.6|6|12|140|w5
선유도해수욕장 앞 갯바위|33|358208|1264068|1.3~1.8|11|0|27|w5
상왕등도 북쪽 끝바리|34|356668|1261108|7~10|3|0|149|w6
상왕등도 터널바위|34|356562|1261073|2.5~5|3|0|149|w6
위도 철탑 부근|34|355774|1262536|2.4~3.3|3|15|150|w6
위도 미영금해수욕장 갯바위|34|355889|1262600|2.7~3.5|3|15|36|w6
비금도 명사십리해수욕장 갯바위|35|347886|1259528|5.2~6.1|3|48|151|w8
비금도 가산리 진골 갯바위|35|347735|1259991|1.3~1.7|4|16|152|w8
대흑산도 정촌리 홈통 부근|99|346716|1254392|2.2~3.7|8|10|153|w8
금오도 매봉산 직벽|36|345038|1277349|28~30|3|17|38|s5
상사량도 염소자리|37|348267|1281897|7~8|7|18|40|s7
상사량도 돈지항 부근 갯바위|37|348361|1281784|7.5~10|9|19|124|s7
환덕리 묵곡천|100|350501|1280098|1.7~2.1|3|1|154|s7
초양도 남동측|95|349247|1280457|5.7~10.4|0|44|129|s7
삼각여|91|345658|1281888|3.4~8.4|0|43|119|s8
연화항 인근 갯바위|90|346516|1283512|4.4~9.7|0|42|118|s8
사수건 철탑 갯바위|47|360371|1265388|1.2~2|11|1|55|w5
소안도 농서 부근 갯바위|50|341229|1266382|5.5~6.3|22|9|155|s2
내나로도 고막포 부근 갯바위|19|345083|1274901|4.8~5|0|49|156|s4
소거문 북단|77|342976|1273965|7.3~9.9|0|37|96|s4
금당도 목섬 철탑밑|5|344000|1270606|0.4~4.2|0|1|5|s4
대청도 서풍받이 끝|23|377987|1246830|3.7~7|0|9|23|
채석장 부근|101|375596|1263126|1.3~3.7|2|50|157|w1
덕적도 능동자갈마당 갯바위|60|372646|1261029|2~3|2|24|109|w1
굴업도 해수욕장 동쪽 갯바위|25|371951|1259923|2.5~3|11|10|27|w1
하추자도 오지박 입구|57|339536|1263133|0~2|4|5|73|s3
대이작도 작은풀안해수욕장 정자 부근|18|371684|1262597|1.2~1.9|10|0|25|w1
방축도 독립문바위|32|358466|1263659|2.3~3|10|27|81|w5
거문도 취곶 부근 갯바위|85|340529|1272759|3.7~5.1|20|14|158|s6
상장고지단 갯바위|102|349343|1260572|1.8~1.9|3|51|146|w8
거북바위|56|346044|1260549|2.2~5.8|3|0|70|w8
삽시도 물망터|28|363337|1263407|1.6~2.5|8|0|31|w4
삼천포대교 밑 갯바위|95|349257|1280496|1.2~11.1|0|44|129|s7
똥여|91|345622|1281877|3.4~13.8|0|43|119|s8
떡바위|24|372630|1263353|1.3~2|2|5|25|w1
소야도 대금두(진대끝) 부근|60|372081|1261941|20~25|11|24|76|w1
백아도 서쪽 곶부리|25|370812|1259416|7.6~8|0|9|27|w1
소안도 산호도 부근 갯바위|50|341870|1266351|11.6~12.2|3|9|59|s2
공고지 갯바위|52|344226|1271435|3.5~6.4|3|13|159|s4
거문도 코바위|85|340602|1272799|14~16|23|14|144|s6
하왕등도 오지바위|34|356346|1261243|3.6~6|5|0|149|w6
외나로도 창포골 갯바위|19|344712|1275064|8~10|3|49|145|s4
차귀도 등측 갯바위|20|333114|1261536|0.5~5|8|5|20|j3
하사량도 레이더기지 부근 갯바위|37|347953|1282413|4.8~6.3|3|52|126|s7
김녕 목지코지 갯바위|103|335637|1267309|3.6~6.5|4|5|160|j1
동등 갯바위|86|335330|1268515|1.5~10|0|5|21|j4
우두곶 우측 갯바위|86|334906|1269612|2.3~2.4|0|5|21|j4
방두곶 흰등대앞 갯바위|21|334269|1269347|1.7~5|0|5|21|j4
태흥리 갯바위|22|332783|1267312|1.9~3.8|0|5|22|j2
상금리굴 인근|14|346726|1251874|4.1~5.9|0|6|14|w8
신작 부근|46|347359|1273767|0.1~0.9|3|13|54|s4
대운두도 부근|46|347482|1275592|0.7~6.1|3|13|54|s5
혈서 상단|69|346859|1277923|4.5~4.9|3|33|88|s5
오천동해수욕장|69|347936|1277574|8.4~9.9|0|33|88|s5
땅콩여 동측|87|341894|1270826|6.6~16|8|41|115|s2
장도 서측|87|342053|1271535|5.2~10|0|53|115|s4
장도 동측|87|342079|1271772|23~41|3|54|115|s4
반초섬 맞은편|77|342934|1273633|2.5~2.8|3|37|96|s4
손죽 등대 밑|77|342955|1273512|8.6~26|3|37|96|s4
잔거리 홈통|77|342956|1273804|9.6~15.3|3|37|96|s4
소거문 서측 인근|77|342875|1273877|4.7~7.6|3|37|96|s4
소거문 서코지|77|342782|1273906|10.4~20|3|37|96|s4
소평도 남측|78|342567|1274505|18.3~20|0|38|96|s4
평도 우측 넓은 자리|78|342468|1274552|12.3~16.5|0|38|96|s4
광도 서측 홈통|78|342645|1275283|18.2~18.5|0|38|96|s4
광도 남측|78|342607|1275305|18.2~18.5|0|38|96|s4
구멍섬 갯바위|79|340556|1273970|0.6~0.7|0|39|88|s6
큰매리 갯바위|49|353000|1261411|2~5|0|5|58|w7
이미 앞바다|49|352778|1261421|0.2~0.4|3|40|98|w7
옥섬|80|350533|1260769|0.1~0.9|2|1|99|w7
외교도 등대포인트|80|350375|1261261|0.6~2|0|1|99|w7
증도대교 북단|80|350260|1261687|2.8~5|0|1|99|w7
소정섬 포인트|81|349270|1262760|0.4~1.9|7|1|100|w8
부사도 갯바위|81|350062|1262469|2~6.2|3|1|100|w8
오산항|81|349977|1261213|0~1.2|3|1|100|w7
복용리해안 철탑 밑|104|348985|1263500|1.7~2.1|3|1|161|w8
성촌|83|346224|1258092|5~7.6|0|55|162|w8
딴목섬 갯바위|83|346058|1258620|9.5~10|3|0|102|w8
수암말(에름바우) 부근|39|347967|1283643|1.2~1.5|3|0|163|s8
비진도 상투바위|40|347083|1284674|8~10|1|0|42|s8
오포 흑산태|93|347061|1286162|5.2~6|6|0|126|s9
오지막 해안 끝바리|93|347567|1286439|6.8~7.3|3|0|164|s9
구조라해수욕장 호안로 갯바위|93|348033|1286921|1.6~2|3|0|127|s9
시노도 갯바위|42|376131|1257259|0~6.3|2|21|49|w1
구지도 북측 갯바위|42|376396|1256829|1.2~5|0|21|49|w1
조각공원 동측 갯바위|94|375263|1264080|1.5~1.7|3|1|128|w1
신도 동측 끝단 갯바위|94|375346|1264726|1.3~4.7|4|1|165|w1
신도 남측 끝단 갯바위|94|375111|1264667|2.8~3.2|3|1|165|w1
왕산 갯바위|43|374574|1263614|1.1~2.4|3|10|166|w1
을왕리 갯바위|43|374439|1263652|0.1~1.7|3|10|142|w1
영종도 남측수문|43|374220|1264350|0.5~0.8|3|5|53|w1
방포해변 북측 갯바위|44|365093|1263251|1.1~1.4|0|1|52|w3
샛별 해수욕장 남측 갯바위|45|364432|1263338|0.4~0.9|0|22|52|w3
사도 갯바위|45|364641|1264349|0.6~1.5|0|22|51|w3
북측 갯바위|10|366886|1260805|2.1~7|4|2|10|w3
코끼리 바위|10|366825|1260896|1.3~2.4|0|2|10|w3
죽도 동측 갯바위|47|360361|1265309|1.2~1.5|0|1|55|w5
장골 북측 갯바위|47|360450|1265443|0.3~0.9|0|1|56|w5
우물밑 좌측 갯바위|48|353707|1260413|6.2~6.8|3|5|167|w7
양골앞 갯바위|49|352889|1261517|1.5~2.5|0|5|58|w7
상태도 마을 앞 갯바위|99|344350|1252815|5.1~6.8|0|56|168|w9
노화도 북쪽 목부분 홈통|50|342339|1265606|8~10|3|9|169|s2
노화도 갈미각 부근 갯바위|50|342130|1265556|3.8~4.5|3|9|65|s2
보길도 망월각 갯바위|50|341393|1265047|6.3~7|0|9|170|s2
소안도 청변각 갯바위(코바위)|50|341815|1266843|3.1~5|5|9|155|s2
소안도 밖고래여 부근|50|341484|1266826|3.2~3.8|3|9|155|s2
보건소 하단 부근|15|342066|1254693|13~16|0|0|15|w9
고흥만방조제|73|346535|1272241|0.8~1.6|3|10|92|s4
내마도 하단 부근|15|342062|1254655|10~16|0|0|15|w9
우도|64|348606|1263866|0.2~0.3|3|28|83|w8
금호바닷가펜션 부근|64|346969|1263635|0.9~1.5|3|28|83|w8
고도|65|346685|1262528|2.5~3.6|0|29|84|w8
월낭산 서측|65|346315|1262931|0.1~0.6|3|29|84|w8
서거차 북쪽 홈통|66|342600|1259179|1.8~4.1|0|30|85|s1
상어여 갯바위|66|342442|1259231|0.9~9.2|0|30|85|s1
동거차 망도|66|342447|1259539|2.7~12.8|0|30|85|s1
맹골 돔바위|66|342171|1258466|1.5~1.9|0|30|85|s1
슬도 북단|16|342662|1261504|3.2~4.7|0|45|16|s1
변도|16|342672|1261683|7.7~26|0|45|16|s1
초도|16|342276|1261642|0.2~9.5|0|31|16|s1
추자대교|67|339528|1263038|0.1~0.2|0|32|86|s3
석죽머리 부근|67|339352|1263282|0.1~1.8|8|32|86|s3
승봉도 소각장 부근|18|371750|1262939|1.1~1.9|3|16|32|w1
소염도|74|344353|1273290|2.1~3.5|0|8|93|s4
까치목골 앞|74|345052|1273877|1.3~1.5|3|8|93|s4
대바래섬 북측|74|343792|1272744|1.9~9|4|8|93|s4
둔병도 남측|75|346233|1275406|6.8~17.9|0|34|94|s4
낭도 철탑 밑|75|346027|1275258|1.6~6.3|0|34|94|s4
추도 남측|75|345906|1275710|3.8~6|0|47|94|s4
형제도 앞|2|342250|1260572|2.2~3.2|3|1|104|s1
간서 갯바위|3|340632|1250952|5.7~13.7|0|1|171|w9
칼바위|3|340963|1250980|4~7.8|0|1|3|w9
장개다랑 갯바위|3|340918|1251116|3.9~4.1|0|1|3|w9
거북바위|3|340506|1251397|2.2~5|3|1|3|w9
울산 슬도|105|354781|1294312|0.5~1.8|14|24|172|e1
큰납닥여|3|340479|1251356|1.4~5.9|3|1|3|w9
금곡 해수욕장 남측 갯바위|53|343041|1269682|4.2~5|0|1|67|s2
수리망태|6|342517|1272566|6.7~10|0|1|6|s4
오밖끝|6|342307|1272607|1.6~4.4|0|1|6|s4
넙데기|6|342128|1272369|6.4~8.4|6|1|6|s4
채석장 갯바위|106|344942|1260479|2.1~3.3|0|40|173|s1
상조도 북측 철탑 아래|2|343426|1260266|1.4~2.5|10|1|2|s1
조도대교 남단|2|343190|1260391|1.2~4.1|12|1|2|s1
검둥여|67|339753|1263156|0.4~1.9|0|32|86|s3
대성식품 길 끝|70|343581|1264992|0.4~0.7|3|9|89|s2
연초도 갯바위|71|343387|1266177|0.3~0.4|3|10|90|s2
고마도 북측 해안|71|344180|1267109|0.7~0.8|3|10|90|s2
사후도 동측 갯바위|71|343992|1267451|0.1~1|3|10|90|s2
만덕호 갈대밭|72|345697|1267591|0~2|3|10|91|s2
만덕호 우측|72|345676|1267641|0~2|3|10|91|s2
덕적도 소재해변 갯바위|60|372618|1261104|2.2~5|4|24|109|w1
소야도 남서쪽 갯바위|60|372007|1261792|1.3~1.5|2|24|76|w1
문갑도 한월리해수욕장 갯바위|61|371820|1261048|1.4~1.7|10|9|32|w1
영흥도 십리포해수욕장 갯바위|62|372832|1264890|1.2~2|4|10|174|w1
제부도 매(삼형제)바위 부근|98|371565|1266183|1.1~1.4|3|5|175|w1
십이동파도 큰 쌍섬|31|359935|1262352|7.5~12|4|25|107|w5
하왕등도 북쪽 갯바위|34|356449|1261150|3.6~5|5|0|149|w6
비금도 하누넘해수욕장 갯바위|35|347478|1258927|3.3~4.7|2|48|151|w8
도초도 문바위 부근|35|346864|1259146|3~5.3|8|16|46|w8
흥남해수욕장 몽돌밭|41|349588|1287153|1.1~1.9|3|0|176|s10
남측 해변 동측 갯바위|10|366680|1260547|2.8~4.1|0|2|10|w3
죽도 북측 등대 부근 갯바위|47|360415|1265288|0~2.3|11|1|56|w5
청산도 동촌리 갯바위|11|341801|1269238|11.5~13|2|4|64|s2
외나로도 노랑바위|19|344122|1274915|12.3~14|0|8|145|s4
하도해수욕장 우측 갯바위|86|335106|1269050|1.4~2|0|5|21|j4
세배코지 갯바위|86|335229|1269486|1.1~2|0|5|21|j4
슬도 선창 갯바위|16|342598|1261557|1~4.7|0|45|16|s1
모정의 쉼터 부근|67|339462|1263409|1.2~3.1|0|32|86|s3
횡간도 좌측 끝|67|340106|1263298|2.3~2.4|21|32|86|s3
시산도 북측|74|344164|1272415|0.5~2.9|3|8|93|s4
잔거리 넓은 자리|77|342946|1273739|2.9~9.6|3|37|96|s4
소거문 계단|77|342961|1273994|7.9~9.9|3|37|96|s4
남측 직벽|79|340575|1273916|0.3~8.2|0|39|88|s6
검산항|81|349935|1261071|0.3~1.5|3|1|100|w7
염산 선창|81|349967|1261814|0~3.2|3|1|100|w8
대룡단 갯바위|97|344096|1277987|0.7~1.3|0|46|131|s5
연도 대바위|97|344128|1277888|1.3~3.1|0|46|131|s5
역포 서측 갯바위|97|344536|1277941|0.2~1.9|0|46|131|s5
조도마을 앞|100|350347|1279980|1.7~2.2|3|1|154|s7
화곡관광농원 앞|100|350231|1280349|0.1~3.4|3|1|154|s7
금문들 앞|100|350084|1280427|0.1~1.5|3|1|154|s7
상족암 유람선 뒷편|89|349044|1281496|1.5~3.8|0|19|117|s7
오리바위 끝|96|347558|1283085|2.3~6.7|0|23|130|s8
돌 무너진 자리|96|347590|1282862|2.5~2.9|0|23|130|s8
연등 끝|96|347630|1282943|3.1~5|0|23|130|s8
막끝 갯바위|90|346453|1283766|8.8~10.2|0|42|118|s8
아랫마을 갯바위|90|346579|1283415|2.5~2.9|0|42|118|s8
반하도 갯바위|90|346543|1283532|1.9~4.1|0|42|118|s8
미끄럼바위 근처|91|345584|1281814|14.5~15.9|0|43|119|s8
너부렁여 근처|91|345589|1281773|14.5~15.9|0|43|119|s8
냇골챙이 정자 아래 갯바위|63|331650|1262688|0.4~1.5|0|5|82|j3
연도 산태바위|97|344249|1278095|0.2~1.6|0|46|131|s5
덕포 갯바위|97|344169|1277965|0.7~1.3|0|46|131|s5
북저바위 갯바위|9|375016|1309202|2.4~3.6|0|0|177|e8
상족암 유람선 갯바위|95|349044|1281496|1.5~3.8|0|44|129|s7
용두암 중앙|96|347558|1282866|5~7.8|0|23|130|s8
진강정 갯바위|90|346390|1283562|3.9~7.9|0|42|118|s8
덕적도 목섬 부근|60|372424|1261447|2~2.4|4|24|109|w1
영흥도 양로봉 갯바위(신노루)|62|372634|1264298|2.3~4.1|4|10|178|w1
원산도해수욕장 서측 갯바위|28|363633|1264203|1.9~2.5|4|12|179|w4
하사량도 은포마을 갯바위|37|348082|1282167|5.9~6.3|3|52|126|s7
삼여(뽕나무강정) 부근 갯바위|38|346211|1282561|7~8|0|20|42|s8
여차항 몽돌해수욕장 갯바위|93|347137|1286248|3.3~5.1|6|0|126|s9
소안도 비자리 해안갯바위|50|341751|1266622|1.5~2.2|3|9|180|s2
신수도 남쪽 갯바위|7|348863|1280738|1~2.7|0|1|7|s7
가천 갯바위(다랭이마을)|107|347260|1278994|9.8~10|3|1|69|s7
고래등|8|347026|1281684|39~39|3|2|8|s7
염소자리|8|346970|1281730|3.4~5|3|2|8|s8
용두단|88|347349|1284820|4.6~7|2|0|181|s8
상추자도 다무레미 앞 갯바위|57|339675|1262848|2.7~5|0|5|73|s3
상추자도 목개 해안|57|339619|1262857|1.8~2|0|5|73|s3
수월봉 갯바위|20|332958|1261625|12~12.8|8|5|20|j3
초리도 서측|58|350756|1286876|3.8~4.6|3|1|74|s9
각흘도 갯바위*|2|342572|1260541|0.2~4.1|0|1|104|s1
수원늘 등대|55|349467|1278909|0~3.3|0|1|69|s7
유구마을 해안 갯바위|107|347492|1278379|0.6~1.6|0|1|69|s5
관음도 갯바위|9|375431|1309195|2.2~3.3|0|0|182|e8
추자대교 아래|57|339532|1263039|2~3.2|4|5|73|s3
진등끝 갯바위|90|346406|1283812|5.9~8.2|0|42|118|s8
연화항 서측 끝|90|346498|1283449|9.7~11.7|0|42|118|s8
매여|91|345569|1281828|14.5~15.9|0|43|119|s8
모개도 부근 갯바위|38|346462|1282649|7.2~10.1|4|20|183|s8
노적마을 쇠고락 갯바위|38|346221|1282879|4~5|0|20|42|s8
십이동파도 사자섬|31|359971|1262400|7.5~12|4|25|107|w5
비진도 비둘기강정 부근 갯바위|40|347236|1284670|3.6~5.3|1|0|184|s8
대매물도 수리바위|40|346336|1285706|1.4~2.1|4|0|185|s8
대포 계단바위|93|347069|1285756|10~16|3|0|186|s8
망치마을 곶부리|93|348058|1286688|2~3.2|3|0|164|s9
수기해변 동측 갯바위|94|375461|1264380|0.1~0.5|3|1|187|w1
선녀바위|43|374356|1263813|0.2~0.5|3|10|142|w1
북쪽 끝바리|79|340628|1273865|0.3~0.8|0|39|88|s6
검등서 갯바위|97|344601|1277937|2.3~2.9|0|46|131|s5
배미말 갯바위|97|344512|1278169|2.7~3.5|0|46|131|s5
국화도 서쪽 곶부리|26|370582|1265513|1.3~2.1|3|0|28|w2
내나로도 등대 밑 갯바위|19|344746|1275068|7~9|3|49|188|s4
죽항 송도|16|342683|1260923|6.1~8|12|0|16|s1
배알도해수욕장 부근|76|349596|1277578|0~2|4|36|95|
법도 맞은편|100|350196|1280378|0.1~1.5|3|1|154|s7
진촌 서갯바위|101|375456|1263212|1.2~1.6|11|50|189|w1
목가동섬|38|346524|1282426|2.2~3.3|5|20|190|s8
비진도 동북쪽 곶부리|40|347314|1284696|3.2~5|1|0|42|s8
작은여 등대 갯바위|47|360263|1265584|1.3~4.3|11|48|55|w5
노랑여(옛멸터) 부근|48|353468|1260415|3.8~5.2|3|5|110|w7
망재 곶부리|45|364392|1263363|0.4~0.9|11|22|52|w3
동남측 두번째 곶부리|10|366703|1260746|2.4~2.5|0|2|10|w3
죽도 서측 갯바위|47|360358|1265227|0~1.9|11|1|56|w5
안청강여 등대 갯바위|47|360525|1265421|0~1.8|0|48|56|w4
국화도 매박섬(토끼섬)|26|370714|1265544|5~5.2|2|0|28|w2
쎄지기 앞 갯바위|48|353725|1260575|2.6~6|0|5|167|w7
철탑 밑 갯바위|48|353598|1260301|4.1~9.5|3|5|57|w7
하태도 기둥바위 부근|99|343925|1252899|6~9|0|22|168|w9
보길도 글쓴바위 부근|50|341569|1266244|6.3~7|0|9|169|s2
보길도 보옥리 몽돌해안|50|341262|1265196|2.1~2.6|6|9|191|s2
내동리 양식장 부근 갯바위|51|343063|1268547|1.4~1.8|1|9|63|s2
말도 북동쪽 곶부리|32|358589|1263258|7~10|4|26|192|w5
청산도 황산말 철탑 부근|11|342004|1268600|1.9~2.5|9|4|64|s2
청산도 코바위|11|341536|1269141|18.8~21|24|4|64|s2
여서도 등대 부근 갯바위|85|339886|1269153|4.7~6|5|14|46|s2
거문도 선바위 부근|85|340071|1273211|9~14|3|14|134|s6
금오도 송고마을 갯바위|36|345494|1277251|4.7~8|3|17|193|s5
6.수월약수터 앞 갯바위|20|333009|1261667|12~12.8|8|5|20|j3
선촌항 부근 갯바위|52|344754|1271084|1.1~1.9|3|13|194|s4
구도 북단|16|342638|1261729|10.5~11.7|0|45|16|s1
송평 해수욕장 죽도|70|344271|1264629|2.7~3.1|1|9|89|s2
상화도 북측|75|346041|1276069|3.6~8.9|3|35|94|s5
빈지박 갯바위|3|340873|1251231|2.3~5|0|1|3|w9
대바위공원|108|353777|1293454|0.1~1.4|0|24|195|e1
녹도 북서쪽 갯바위|29|362764|1262623|3.2~5|0|13|147|w4
연도 해녀막(멸치막)|30|360759|1264446|1.7~2.2|0|13|111|w4
비금도 성목골 부근 갯바위|35|347367|1258896|2.5~3|4|48|37|w8
비금도 통섭바위 부근|35|348066|1259936|9.4~10|3|16|152|w8
상사량도 돈지마을 남쪽 곶부리|37|348315|1281799|4~5.2|12|19|196|s7
하사량도 모자섬 부근|37|348198|1282004|2.7~3.5|3|19|126|s7
버러기미|56|345552|1261027|3.8~5|25|0|70|s1
가사도 북측 갯바위|106|344981|1260547|2.1~4.5|0|40|173|s1
옥도 북측 갯바위|2|343604|1260150|3.7~4.1|15|1|2|s1
멍신여|3|340948|1251037|2.6~9.4|0|1|3|w9
비견도엿도|5|344062|1270845|4.3~5.8|0|1|5|s4
신구리 철탑 앞|53|343391|1270179|0.9~2|0|1|197|s2
솔거섬|6|342127|1272613|14.1~14.3|6|1|6|s4
향일암 갯바위|54|345968|1278076|1.8~2.2|3|1|68|s5
번자리|8|347068|1281685|3.3~3.4|3|2|8|s7
용초도 철탑 동측 갯바위|88|347350|1285142|0.9~1.1|4|57|198|s8
무릉리 해안도로 갯바위|20|332570|1261862|5.7~9.1|8|5|20|j3
대흑산도 예리 갯바위|99|346906|1254484|1.3~2.7|0|10|199|w8
근포마을 곶부리|93|347230|1285847|2.9~3.7|0|0|200|s9
여마진개 갯바위|21|333982|1269074|2~3|6|5|21|j4
홍어굴 하단|14|346850|1252061|3.3~3.9|0|6|14|w8
지중해 카페 북측|64|348436|1264002|0.2~0.3|3|28|83|w8
최영장군 사당 앞|67|339659|1262944|1.1~1.9|0|32|86|s3
소죽리 죽도|70|343433|1265138|0.8~1.3|3|9|89|s2
우도 상단|73|347270|1273079|0.2~1.5|3|10|92|s4
지죽도 남서측|74|344335|1273029|3.2~7.9|1|8|93|s4
장도 인근 다리|69|347468|1276652|2.4~2.7|3|33|88|s5
소평도 계단|78|342583|1274520|18.3~20|0|38|96|s4
진송말 부근 갯바위|39|348263|1284411|2.8~3.5|0|0|201|s8
모경말 갯바위|97|344595|1278077|2.8~3.6|0|46|131|s5
매여 앞 갯바위|91|345588|1281833|14.5~15.9|0|43|119|s8
모도 좌측부근|14|347201|1251966|2.4~2.7|0|6|14|w8
남성리 해수욕장|74|345195|1274097|0.1~2.7|3|8|93|s4
옹짓물 정자 아래 갯바위|63|331705|1262789|0.2~2|0|5|82|j3
죽도 등대 부근|66|342255|1258492|3.4~6|0|30|85|s1
청석 갯바위|67|339643|1262837|0.8~1.1|0|32|86|s3
하과도 서측|75|346246|1275335|2.3~8.5|0|34|94|s4
딴섬 부근|80|350480|1260954|0.9~2|0|1|99|w7
소류지|0|346145|1261271|0.6~2|3|0|0|w8
상추자도 청석 갯바위|57|339639|1262853|1.2~2|0|5|73|s3
영흥도 용담리해수욕장 부근|62|372418|1264811|1.4~2.2|4|10|202|w1
논골 끝 갯바위|48|353641|1260209|6.4~8|12|5|57|w7
두리도 남측|74|345112|1274138|2.9~3.2|3|8|93|s4
만작굴|97|344172|1278080|1.6~25|0|46|131|s5
촛대바위 인근|90|346457|1283431|5.4~6.8|0|42|118|s8
소청도 예동 갯바위|23|377690|1247489|2.8~3.4|13|9|24|
승봉도 참나무골|18|371654|1263183|1.5~2|3|16|203|w1
승봉도 철탑앞 갯바위|18|371649|1262948|1.1~1.5|10|16|204|w1
비금도 용머리바위|35|347664|1258916|4.2~6.1|0|48|205|w8
보길도 치마끝 갯바위|50|341461|1266041|3.7~4.5|4|9|65|s2
풍력발전소 앞 갯바위|20|333368|1261630|0.5~1.2|8|5|20|j3
슬픈여 부근|14|347052|1252145|1.1~4.8|0|6|14|w8
죽항 남쪽 갯바위|16|342612|1261100|1.5~6.7|6|0|16|s1
서건도 갯바위|13|332303|1264977|2.8~10|0|1|13|j2
하예마을 서측 갯바위|13|332305|1263705|0.2~2.1|0|1|13|j3
병풍바위 좌측|14|346696|1251810|2.5~4.7|0|6|14|w8
거북바위 인근|14|346935|1251924|0.8~1.7|0|6|14|w8
홍어굴 부근|14|346914|1252094|0.6~2.5|0|6|14|w8
만재도 남측 해안|15|342034|1254691|16~22|0|0|15|w9
하조도 매동여|16|342776|1260937|0.1~4.1|1|0|16|s1
독거 북단|16|342627|1261824|3.3~14.2|0|45|16|s1
목리 인근 갯바위|67|339544|1263128|0.1~1.5|0|32|86|s3
추포도 북측 갯바위|67|339880|1263238|1~3.6|21|32|86|s3
소죽리 중도|70|343391|1265167|0.3~0.6|3|9|89|s2
만수리 남측 갯바위|71|344177|1266736|0.5~1.1|3|10|90|s2
내도 갯바위|71|344458|1267340|0.8~1.5|3|10|90|s2
고마도 동측 갯바위|71|344061|1267249|0~2|3|10|90|s2
만덕호 좌측|72|345657|1267575|0~2|3|10|91|s2
외호도 갯바위|72|344619|1267902|0.2~0.6|4|10|91|s2
신기촌들 갯바위|75|346351|1274756|0.2~0.3|8|47|94|s4
상화도 해변가|75|346001|1275964|2.1~13.5|8|35|94|s5
내치도 하단|69|346941|1277879|3.1~4.7|3|33|88|s5
신덕해수욕장 부근|69|348139|1277699|0.7~7.8|3|33|88|s5
마도 갯바위|76|349406|1277759|2~2.2|4|36|95|
장도 남동측|87|342025|1271660|20~26|0|54|115|s4
반초섬 남측|77|342948|1273648|2.5~2.8|3|37|96|s4
잔거리 동측|77|342959|1273819|9.6~15.3|3|37|96|s4
소거문 서코지 좌측|77|342801|1273879|7.6~20|3|37|96|s4
광도 북측|78|342698|1275327|4.7~10.4|0|38|96|s4
덜섬 끝바리|79|340533|1273856|0.1~13.8|0|39|88|s6
광산리 서측끝단|80|350766|1261233|2.1~5.1|3|1|99|w7
침해섬 포인트|81|349230|1262099|0~3.5|8|1|100|w8
복용리 해안|104|348993|1263436|0.7~2.1|3|1|161|w8
손죽 서측 낮은 자리|77|342877|1273484|9.1~12.7|3|37|96|s4
삼봉끝 등대|80|351452|1261637|0.1~5.3|0|1|99|w7
진서말|102|348715|1259689|0~5|4|51|146|w8
관매도 서측 곶부리|2|342306|1260255|0.9~3.1|7|1|104|s1
딴작부치|6|342389|1272622|0.3~1.6|0|1|6|s4
비안도 남쪽 갯바위|31|357481|1264483|4.3~5.1|4|12|140|w5
위도 대멀 부근|34|356105|1263151|1.7~2|3|15|150|w6
남측 끝단 갯바위|10|366680|1260509|2.8~3.1|0|2|10|w3
고이도 서측 철탑밑|81|349634|1262880|0.8~1.7|4|1|100|w8
해저유물 포인트|81|350000|1260976|0~3.8|3|1|100|w7
생일도 헬기장 앞|53|343245|1270159|1.2~2|0|1|67|s2
비안도 남서쪽 직벽 홈통|31|357304|1264497|5.3~8.2|11|12|140|w5
죽항 북쪽 철탑 밑|16|342708|1260964|1.4~6.9|1|0|16|s1
소안도 담축끝 갯바위|50|341205|1266697|12~14|3|9|155|s2
대흑산도 섯개해수욕장 갯바위|99|346607|1254241|3.3~5|8|10|153|w8
북측 해변 옆 갯바위|10|366902|1260864|0.4~3.1|0|2|10|w3
치안센터 하단 부근|15|342050|1254744|13~16|0|0|15|w9
사후도 북측 갯바위|71|344015|1267327|0~2|3|10|90|s2
대중끝|80|350522|1260852|0.2~0.3|2|1|99|w7
달밭밑|83|346283|1258565|0.3~3.4|0|58|206|w8
작은모래땅 갯바위|106|344840|1260326|3.5~8.2|0|40|173|s1
위도 논금해수욕장 갯바위|34|355808|1262514|2.3~3.2|3|15|150|w6
손죽 해안|77|342917|1273545|6.3~8.6|3|37|96|s4
통곶지비 부근 갯바위|38|346393|1282989|3.1~5|3|20|42|s8
네바위 사이 골창|90|346348|1283768|7.2~12.2|0|42|118|s8
방죽포 철탑 부근 갯바위|51|343443|1268963|2.1~2.6|1|9|61|s2
용황리 해안|53|343536|1270826|0.9~2|3|1|197|s4
명지마을 해안도로|2|343122|1260269|0~0.1|12|1|2|s1
호두마을 뒤등|88|347323|1285045|1.7~2|4|1|207|s8
문갑도 진뿌리|61|371657|1261092|3~3.8|4|9|32|w1
우물밑 우측 갯바위|48|353755|1260538|2.6~6|3|5|167|w7
욕지끝바리|91|345724|1281886|11.6~11.8|8|43|119|s8
문 끝 갯바위|48|353318|1260140|1.9~3.3|0|5|110|w7
거문도 칼바위|85|340551|1273258|6.6~8.1|20|14|208|s6
우두곶 갯바위|86|334894|1269640|16.7~20|0|5|21|j4
방구서 좌측 부근|14|346736|1251926|4.7~5.9|0|6|14|w8
탑섬 인근|14|347069|1252011|0.3~2.7|0|6|14|w8
노적봉 하단|14|346806|1252024|0.6~9.3|0|6|14|w8
가란도|64|348668|1263575|0.2~0.3|3|28|83|w8
장감길 끝|64|348182|1263338|3.9~4.2|3|28|83|w8
새말 갯바위|67|339615|1262858|0.8~1.1|0|32|86|s3
남촌휴양지 남측|74|345165|1272385|0.1~1.3|3|8|93|s4
철탑|87|341907|1270698|12.9~17.1|0|41|115|s2
입암두 부근 갯바위|24|372628|1263164|1.2~2.2|2|5|25|w1
외연도 작은 명금 부근|29|362312|1260824|1.3~2.7|7|0|107|w4
하사량도 동포 해안도로 제방|37|348351|1282418|2.1~3|3|19|126|s7
함목해수욕장 갯바위|93|347345|1286514|23~25|10|0|126|s9
연륙교|44|365989|1263234|2.3~3.3|3|1|52|w3
청산도 촛대바위 부근|11|342089|1268726|1.7~2.9|9|4|64|s2
득량만방조제|73|347413|1272127|0.3~0.5|3|10|92|s4
노도 인근|69|347099|1277425|1.9~7.1|3|33|88|s5
신흥리제방수문|5|344297|1270514|0~0.1|3|1|5|s4
굴업도 마을 서쪽 갯바위|25|371869|1259752|1.3~1.8|11|10|27|w1
추도 갯바위|45|364052|1264364|0.1~0.9|0|22|53|w4
매물도 대항 선창|40|346404|1285690|3.1~4.2|1|0|46|s8
덕진포교|100|350446|1280040|1.5~1.7|3|1|154|s7
근여 부근 갯바위|48|353567|1259960|6.8~17|4|5|209|w7
영흥도 비석바위|62|372744|1264353|2.2~4.3|4|10|210|w1
섬돌모루|84|377085|1263256|0.8~2.5|3|1|108|w1
달천도 부근|46|347706|1275592|1.1~3.6|3|13|54|s5
가천 갯바위(레이다기지)|107|347243|1278777|13.1~18.4|3|1|69|s5
치도 남측 갯바위|47|360343|1265226|1.9~4.4|11|1|55|w5
우도|65|346535|1262525|1.6~2.7|0|29|84|w8
실미도해변 갯바위|109|374008|1263941|1~2.5|11|22|211|w1
탑서 우측|14|347243|1252007|3.8~5.6|0|6|14|w8
높은여|96|347610|1282971|3.1~5|0|23|130|s8
배천마을 곶부리|52|344708|1270933|1.6~2.3|3|13|212|s4
발전소 앞 갯바위|63|332361|1263445|1.2~4.6|0|1|213|j3
승봉도 남대문바위|18|371717|1263121|1.4~1.7|3|16|32|w1
금오도 야외음악당 부근|36|345318|1277089|7.5~9|3|17|123|s5
때무리 동측 갯바위|109|373746|1264429|0.1~2.5|4|22|214|w1
보길도 선창리 갯바위|50|341485|1265042|1.3~1.9|0|9|215|s2
독진곶 갯바위|86|335172|1269621|1.1~2|0|5|21|j4
대모도 마도말 갯바위|11|341878|1267505|8.5~10|5|4|184|s2
십이동파도 병풍도 북쪽 곶부리|31|359980|1262196|21~22.3|4|25|79|w5
다무래미 갯바위|67|339688|1262845|0.8~1.1|0|32|86|s3
사후도 남측 갯바위|71|343905|1267429|0.1~1|3|10|90|s2
거문도 대매지끝(용무늬 절벽)|85|340150|1272950|6~13.1|20|14|134|s6
세별곶|13|332320|1264618|9.6~18|0|1|13|j2
슬도 북쪽 넓은자리|16|342657|1261439|3.2~5.1|0|45|16|s1
고이도 남측 철탑 밑|81|349382|1263005|0.8~2.7|2|1|100|w8
상연서 상단|14|346743|1251748|3.9~9.4|0|6|14|w8
신의도 갯바위|2|342331|1260730|0.8~5.5|3|1|104|s1
대청도 검은낭 갯바위|23|378390|1247279|3.1~3.4|0|9|23|
둔벙여 갯바위|81|349210|1262127|0~3.6|8|1|100|w8
채석장 북갯바위(가막머리)|101|375602|1263087|3~3.5|15|50|157|w1
소야도 떼뿌루해수욕장 갯바위|60|372094|1261695|1.1~1.4|2|24|76|w1
영흥도 농어바위|62|372843|1264557|1.2~2|2|10|210|w1
국화도 해수욕장 서측 갯바위|26|370640|1265569|1.3~2.3|2|0|28|w2
원산도해수욕장 동측 소록도|28|363606|1264344|1.4~2.1|4|12|179|w4
연도 채석장|30|360790|1264330|1.6~2.5|7|13|111|w4
선유도 북도 동쪽 갯바위|33|358198|1264235|1.2~1.5|11|0|216|w5
이운항 동쪽 해안 갯바위|39|348030|1284415|1.7~2.2|3|0|125|s8
금장 끝바리|52|344290|1271626|1.2~2.8|3|13|217|s4
외나로도 나로대교 철탑 부근|19|344759|1274567|1.5~2.1|0|8|218|s4
큰굴 부근|24|372634|1262784|1~4|2|5|25|w1
승봉도 촛대바위|18|371616|1263246|1.2~2.2|8|16|32|w1
굴업도 마을 북쪽 갯바위|25|371944|1259815|1.7~2.5|10|10|27|w1
국화도 해수욕장 동측 갯바위|26|370618|1265587|1.2~2.3|2|0|28|w2
신시도 남단 간출여 부근|33|358100|1264488|1.3~1.8|11|12|122|w5
방축도 남서쪽 작은 홈통|32|358465|1263728|7~8.6|8|27|81|w5
하화도 해안길|75|345924|1276149|1.8~3.2|3|35|94|s5
삼섬 포인트|81|349615|1262521|1.6~2.3|4|1|100|w8
항로표지관리소 밑|106|344595|1260420|0.2~1.8|0|40|173|s1
보길도 예송리해수욕장 곶부리|50|341451|1265755|3.6~4.2|4|9|219|s2
영흥도 진여|62|372873|1264707|1.5~2.3|4|10|174|w1
어청도 세미치말 부근|30|361106|1259916|4.4~6.2|3|5|121|w5
상사량도 진촌항 수협 앞 선창|37|348435|1282250|7.2~10.1|12|19|220|s7
문갑도 문갑해수욕장 갯바위|61|371771|1261103|1.3~2|4|9|32|w1
거문도 산굴산 부근 갯바위|85|340485|1273276|15.1~16.3|12|14|46|s6
노랑바위 부근|51|343234|1267863|2.3~3.8|8|9|62|s2
구멍섬 갯바위|90|346644|1283392|2.9~7.1|0|42|118|s8
방축도 남서쪽 큰 홈통|32|358461|1263682|8.3~10|10|27|81|w5
상사량도 술미도|37|348591|1282063|8~10|3|19|221|s7
주이정(주름목) 부근 갯바위|52|344742|1272372|6~10|3|48|180|s4
증도리회관 동측|65|346360|1262885|0.1~0.6|3|29|84|w8
대여자도 하단|46|347553|1275045|1.2~1.8|3|13|54|s5
창촌마을 북쪽 끝 선창|110|349623|1285134|1.2~2.7|3|1|222|s8
도지항|53|343688|1270103|0.9~2|0|1|197|s2
신양리 해안 갯바위|57|339352|1263281|1.8~2|8|5|73|s3
연화도 반하도 골창|90|346518|1283534|4.4~13.3|0|42|118|s8
소이작도 손가락 바위 부근|18|371831|1262494|1.2~1.7|4|0|26|w1
운여 해변 남측 갯바위|45|364255|1263515|0.4~0.9|11|22|52|w3
장도 홈통|87|342035|1271568|20~22|0|59|115|s4
영락리 장원수산 앞 갯바위|20|332421|1262120|5.9~8.2|8|5|20|j3
.솔섬 맞은편|89|349373|1282556|0.1~4.8|3|19|117|s7
동측 갯바위|79|340572|1273983|0.4~5.1|0|39|88|s6
버지 선창|81|350239|1261248|0~0.3|3|1|100|w7
코끼리 바위 남측 갯바위|10|366807|1260874|1.8~2|0|2|10|w3
장재도 남측해안|73|346126|1270117|0.9~1|3|10|92|s4
임자도 남서측 곶부리|80|350569|1260581|0.8~2.9|2|1|99|w7
풍도 북동측 돌출부|27|371157|1263901|1.5~2.6|16|9|27|w2
대리취|3|340704|1250946|9.6~13.3|0|1|223|w9
송아지목|5|344211|1270339|1.3~4.5|0|1|5|s4
흑여*|2|343020|1260968|1.9~5.1|0|1|2|s1
도초도 지남리 남쪽 곶부리|35|346698|1259248|1.9~3.4|1|16|112|w8
소안도 탁구진 부근 갯바위|50|341408|1266802|4.9~5.5|3|9|155|s2
거문도 대린포 갯바위|85|340585|1273159|5~6.2|15|14|158|s6
물내려오는곳|8|346917|1281877|2~3.8|3|2|8|s8
관매도 해수욕장 갯바위|2|342525|1260487|2.7~5|0|1|104|s1
감마금뿌리|42|376052|1257065|1.5~2|0|21|49|w1
물선치|96|347478|1282926|4.3~4.5|0|23|130|s8
안도 칼바위|36|344845|1278250|4.7~5.2|3|17|39|s5
물등개 갯바위|3|340586|1251387|4~5|0|1|3|w9
승봉도 동양콘도 앞|18|371740|1262911|1.3~1.6|26|16|32|w1
동고리 남쪽 갯바위|51|343305|1268938|1.5~3|3|9|61|s2
라마다호텔 앞 해안도로 우측|12|335186|1265241|1.1~1.5|0|5|12|j1
덕적도 파락금이 갯바위|60|372578|1261176|2.2~5|4|24|224|w1
호도 북동쪽 갯바위|29|363026|1262693|3.2~4.3|2|13|32|w4
금진리 철탑 부근 선창|52|344894|1271155|5.1~6|3|48|225|s4
구암리 해안길|74|344690|1273210|0.1~0.2|3|8|93|s4
남진 선창|102|348568|1260656|0~1.5|0|51|146|w8
상조도 서쪽 둥근바위|2|343266|1259958|4~7.8|15|1|2|s1
동부 근처 갯바위|97|344284|1278054|0.1~9.7|0|46|131|s5
실미도북서측 갯바위|109|374026|1263892|0.4~2.5|11|22|211|w1
소안도 월항리 양식장부근|50|341974|1266559|2.5~4.4|27|9|180|s2
하화도 서측|75|345888|1276059|4.7~10.6|3|35|94|s5
발전소 부근|67|339503|1263028|0.2~7.1|0|32|86|s3
거문도 송곡단 부근 갯바위|85|340349|1272826|7~8.1|20|14|158|s6
흔들바위 상단|14|346779|1251926|9.5~10.4|0|6|14|w8
서이말 갯바위 일대|93|347904|1287404|2.9~6.1|3|0|127|s9
소거문 서측|77|342888|1273859|4.7~7.6|3|37|96|s4
안도 동고지 해안갯바위|36|344971|1278182|5~7|3|17|39|s5
고래바위 끝바리|38|346288|1282355|1.2~2|3|20|42|s8
비진도 설품단 부근 갯바위|40|347094|1284474|2.5~5.8|3|0|64|s8
양지암 북바위|41|348941|1287508|3.2~4|3|0|226|s9
굴뿌리|24|372598|1263483|1.4~2.1|2|5|25|w1
문갑도 문턱뿌리 부근|61|371664|1261013|11~13|4|9|32|w1
입파도 서측 갯바위|26|371024|1265371|1.2~1.5|4|0|106|w2
무녀도 제방|33|358058|1264400|1.4~1.8|11|12|27|w5
무생끝 부근|51|343103|1268824|7.7~9|3|9|62|s2
굴업도 마을 동쪽 갯바위|25|371870|1259818|1.2~1.8|11|10|27|w1
삽시도 야의곶 부근|28|363353|1263701|2~2.3|4|0|31|w4
대곡항 북쪽 갯바위|51|343524|1268244|1~1.3|3|9|227|s2
대모도 외라이말 갯바위|11|341958|1267732|7.2~10.1|4|9|11|s2
해금강 도세치 끝|93|347372|1286813|3.3~4|10|0|126|s9
옥룡마을 갯바위|52|344315|1271252|1.5~2.3|3|48|228|s4
금오도 소유마을 갯바위|36|345316|1277700|3.5~4.2|3|17|229|s5
대부도 쪽박섬 부근|62|372144|1265424|1~1.3|3|5|230|w1
조각공원 북측 갯바위|94|375306|1264017|0.6~3.3|15|1|128|w1
우물밑 갯바위|48|353736|1260423|5.6~9.4|10|5|167|w7
고동섬 갯바위|80|350569|1260581|0.5~2|0|1|99|w7
익금마을 선창|111|348775|1261086|0.4~3.4|0|1|146|w8
송도 북측 갯바위|83|346173|1258677|8.1~8.5|7|0|231|w8
바둑바위|3|340856|1250957|1~5.8|4|1|3|w9
파랑끝|6|342454|1272624|7.1~10|0|1|6|s4
대청도 서풍받이 서쪽 갯바위|23|378017|1246798|5.3~6|8|9|23|
대모도 소로지말 갯바위|11|341775|1267612|2~3.1|4|4|11|s2
풍도 채석장 북측|27|371142|1263803|4~5|16|9|27|w2
십이동파도 작은 쌍섬|31|359936|1262408|7~11|4|25|107|w5
안도 철탑 아래 갯바위|36|344718|1278024|5.3~6|0|17|39|s5
학동 용바위|93|347688|1286388|1.7~2.2|3|0|232|s9
금능해수욕장 남측 갯바위|42|376639|1256836|0.4~0.8|0|21|49|
나룻방 밑 갯바위|48|374220|1264350|2.6~6|0|5|167|w1
모진해수욕장 갯바위|67|339519|1263007|1.2~4.8|0|32|86|s3
마산도 선창|81|349526|1262494|0~2.9|4|1|100|w8
승봉도 목섬 부근|18|371573|1263209|1.2~2.2|2|16|32|w1
비양도 동측 갯바위|20|334099|1262318|1.6~2.2|8|5|20|j3
우도치안센터 앞|86|335232|1269581|0.7~2|0|5|21|j4
모진 해수욕장|57|339448|1263344|0.8~2|23|5|73|s3
수기해변 서측 갯바위|94|375459|1264274|2.1~2.6|3|1|187|w1
황도 연륙교 아래|44|365969|1263752|2.8~6.2|3|1|52|w3
작은 마을 동측 안통|10|366731|1260715|2.4~5|0|2|10|w3
똥섬 부근 갯바위|48|353648|1260603|2.6~6|3|5|167|w7
대두끝 갯바위|80|350514|1261066|1.7~3.6|0|1|99|w7
선도북측 선창|81|350068|1262597|0~5|3|1|100|w8
신안교 서단|82|347666|1261278|0~1.3|0|1|146|w8
군내방조제|112|345352|1262336|0~0.6|3|1|233|s1
똥섬 갯바위|48|353624|1260600|4.8~5.8|3|5|167|w7
긴 둑 밑 갯바위|48|353398|1260124|1.2~1.5|4|5|110|w7
현목항 선창|113|343795|1262675|0.2~0.4|0|1|233|s1
막두|6|342478|1272433|29.5~37|1|1|6|s4
무의도 곶부리|109|374124|1264081|0.3~2|11|22|234|w1
선창구미|83|346113|1258598|0.3~0.9|16|2|235|w8
명지식품 해안길|64|348491|1264049|0.2~0.3|3|28|83|w8
석머리|6|342368|1272345|0~9|3|1|6|s4
신수도 북쪽 갯바위|7|349102|1280737|0.9~4.3|0|1|7|s7
꼬막섬|64|348474|1263043|0.2~1|3|28|83|w8
하조도 매동여*|2|342755|1260950|0.6~2.2|1|1|2|s1
검은서|42|376414|1257050|0~0.5|3|21|49|w1
계동등대 옆 갯바위|54|346604|1278060|0.6~0.9|3|1|68|s5
당두곶 우측 갯바위|21|334234|1269321|8~8.2|0|5|21|j4
모상개 해수욕장 우측 갯바위|7|348281|1280872|1.5~6.7|1|1|69|s7
가도 북측 갯바위|83|346233|1258642|4.4~8.8|0|0|236|w8
접도리 선창|113|343890|1262836|0~0.7|3|1|233|s1
비양도 초소 밑 갯바위|20|334059|1262228|0.9~2.9|8|5|20|j3
큰내기 좌측 갯바위|49|352928|1261389|0~2|0|5|58|w7
하조도 등대|2|343116|1260882|1.9~5.4|0|1|2|s1
왕바위|81|349548|1261272|1.7~2|3|1|100|w8
외연도 누적금 부근|29|362309|1260750|1.7~3|17|0|107|w4
비안도 서쪽 돌출여 부근|31|357340|1264484|5~7|11|12|140|w5
방축도 북서바위|32|358529|1263676|7~9|8|26|81|w5
비금도 이미해수욕장 갯바위|35|347586|1258916|3.5~5|0|48|151|w8
용초 뒤등 갯바위|88|347394|1284668|3.4~3.7|2|25|207|s8
예초리 해안도로 갯바위|57|339569|1263366|0~4.3|0|5|73|s3
할망당 아래 갯바위|63|331220|1262668|3.3~9.7|8|5|82|j3
도둑섬 포인트|81|350081|1261011|0.1~1.7|4|1|100|w7
고치여 하늘다리 주변|2|342218|1260368|3.6~4.2|7|1|104|s1
사계리 체육공원 갯|63|332214|1262971|1.3~4.3|2|5|82|j3
중앙대교 북단|111|348006|1261184|0~5.5|0|1|146|w8
하추자도 남동측 끝단|57|339302|1263305|2.1~5|0|5|73|s3
신안교 동단|82|347676|1261322|3.9~9|0|1|101|w8
시모도 연륙교|94|375365|1264146|3.7~4.5|3|1|237|w1
익금해변 갯바위|111|348813|1261219|0.2~0.7|3|1|146|w8
오구멍박벌 갯바위|3|340643|1251115|1.8~3.3|4|1|97|w9
해안길 좌측|75|345961|1275399|2.6~4.9|0|34|94|s4
잠도 서측|58|350599|1286630|0.1~3.9|3|1|74|s9
용머리치 끝|96|347549|1282834|5~7.8|0|23|130|s8
너부렁여|91|345594|1281764|14.5~15.9|0|43|119|s8
수력말과종바위 인근|14|347136|1252119|2.5~15.5|0|6|14|w8
국동항 인근|69|347220|1277254|6.3~8.4|4|33|88|s5
마리나공사장 남측(*화원 마리나 포인트)|65|346834|1262578|0.7~1.5|3|29|84|w8
흰여|87|342165|1271331|17.2~21.5|0|41|115|s4
독립문 인근|14|347165|1252086|3.3~7|0|6|14|w8
연화리 갯바위|90|346418|1283636|10.1~10.7|0|42|118|s8
동거차 둥근섬|66|342471|1259358|1.9~2|0|30|85|s1
소슬도|16|342541|1261557|1~2.2|0|45|16|s1
추도|74|344791|1273820|5.3~5.5|3|8|93|s4
사도 서측|75|345926|1275534|1.3~2.2|0|47|94|s4
검은모래해변 부근|69|347696|1277506|0.8~9.8|3|33|88|s5
소거문 홈통|77|342826|1273884|7.6~20|3|37|96|s4
어란리 서측|70|343788|1264738|0.6~1.7|3|9|89|s2
사내방조제|71|344617|1267394|0.2~0.4|3|10|90|s2
똥여부근 갯바위|79|340589|1273957|0.3~3.1|0|39|88|s6
대바위 인근|90|346421|1283445|3.8~4.6|0|42|118|s8
염도 좌측|67|339743|1263060|0.8~1.1|0|32|86|s3
삼분갑 근처 갯바위(*삼천포 마리나 포인트)|95|349588|1280321|1.2~6.3|0|44|129|s7
문턱개 북측|92|348626|1283884|1.4~3.5|3|0|120|s8
빗바위|91|345706|1281892|11.6~11.8|8|43|119|s8
도시촌 길 남측|64|348149|1263473|0.8~7.3|3|28|83|w8
한옥민박 옆|74|344734|1272336|2.3~2.9|3|8|93|s4
해돋이까페 부근|58|351041|1286012|1.3~2.5|3|1|74|s9
가오치 마을 앞|89|349091|1283198|0.6~2.9|3|19|117|s8
내마도상단|15|342105|1254643|10.5~14|0|0|15|w9
동굴 좌측|79|340612|1273902|0.2~0.8|0|39|88|s6
막개도|58|351376|1286000|1.2~8.1|3|1|74|s9
섬생이 좌측|67|339392|1263093|2.5~9.4|0|32|86|s3
득량도 우측|17|346025|1271077|0.5~0.8|3|7|17|s4
가마동섬|90|346615|1283481|1.9~3.3|0|42|118|s8
선정 부근|46|347511|1273896|0.2~1|3|13|54|s5
모삼머리들|64|348679|1263211|1.9~2.3|3|28|83|w8
검둥여 부근|67|339759|1263130|0.4~1.9|0|32|86|s3
사진 2리 남단 영덕 무지개 폭포|114|365287|1294409|0.6~1.9|0|24|238|e3
축산 죽도산 갯바위|115|365087|1294529|0.9~1.3|0|24|239|e3
석리 탐조등 노물다섯짬 해안도로 갯바위1|116|364588|1294363|1~1.1|0|24|238|e3
석리 탐조등 노물다섯짬 해안도로 갯바위2|116|364544|1294354|1~1.1|0|24|238|e3
금진 2리 마을 회관 갯바위|117|363704|1293980|0.1~0.4|0|24|240|e3
남호 해수욕장 백사장|118|363277|1293800|0.3~2|2|24|241|e3
장사해수욕장 남동쪽 갯바위|119|362775|1293797|0.1~0.4|0|24|241|e3
부경리 갯바위1|120|362750|1293811|0.1~0.4|0|24|238|e3
부경리 갯바위2|120|362736|1293800|0.1~0.4|0|24|238|e3
석병방파제 갯바위|121|360227|1295800|0.8~1.1|0|24|238|e2
심정 3리 갯바위|122|360085|1295786|0.8~1.1|0|24|242|e2
구룡포 해수욕장 남측 갯바위1|123|359946|1295665|0.1~1.1|0|24|242|e2
구룡포 해수욕장 남측 갯바위2|123|359915|1295679|0.1~1.1|2|24|242|e2
구룡포항 장길리 보릿돌|124|359749|1295530|0.8~1.2|0|24|242|e2
장길리 복합 낚시 공원|124|359516|1295511|1.1~1.5|0|24|242|e2
신창 간이 해수욕장|125|358904|1295248|0.1~2|2|24|242|e2
양포항 남쪽 갯바위|126|358719|1295230|0.2~4.5|0|24|242|e2
계원 2리 등대 갯바위|127|358535|1295255|0.1~4.6|0|24|242|e2
척사방파제 북쪽 갯바위|128|358169|1295133|0.2~1.7|0|24|242|e2
척사방파제 남쪽 갯바위|128|358126|1295109|0.2~1.4|0|24|242|e2
감포항 송대말 등대 앞 갯바위|129|358065|1295117|0.1~0.5|0|24|242|e2
판지항 남측 갯바위|130|356123|1294584|0.3~1.2|0|24|243|e1
제전항 남측 갯바위|131|356063|1294625|0.4~1.2|14|24|244|e1
우가포갯바위|132|355925|1294638|0.1~2|14|24|245|e1
주전몽돌해변|133|355658|1294557|0.1~2|0|24|246|e1
신암1리 방파제 동측 갯바위|134|353476|1293320|0.7~2.1|14|24|247|e1
신평소공원 윷판대|135|352935|1292609|0.8~0.9|0|24|248|s10
온정방파제 동측 남사암|136|352831|1292600|0~1.1|0|24|249|s10
대변항 북측 갯바위|137|352212|1292384|0.4~1.1|14|24|250|s10
원앙대(오랑대공원)|138|352057|1292283|0.1~4.7|0|24|251|s10
죽도갯바위(송일정)|139|351789|1292062|0.9~3.5|0|24|252|s10
망양휴게소 갯바위|140|368727|1294216|0.9~1.6|0|24|253|e4
사동항 남측 갯바위|141|368229|1294497|0.1~1.7|14|24|253|e3
봉산리 백사장 남측 갯바위|142|367807|1294697|0.1~1.4|14|24|253|e3
봉산리 주변 갯바위1|142|367758|1294721|0.1~1.1|0|24|253|e3
봉산리 주변 갯바위2|142|367716|1294758|0.1~1.1|14|24|253|e3
봉산리 주변 갯바위3|142|367678|1294786|0.1~1.1|14|24|253|e3
직산리 주변 갯바위1|143|367331|1294762|1.4~1.7|14|24|254|e3
직산리 주변 갯바위2|143|367271|1294774|1.4~1.7|14|24|254|e3
거일리 주변 백사장|144|367187|1294726|0.1~1.1|14|24|255|e3
거일리 주변 갯바위|144|367109|1294757|0.1~1.1|0|24|238|e3
거일리 주변 해안도로 갯바위|144|367042|1294747|1~1.1|14|24|238|e3
울진 바다목장 해상낚시 공원 및 주변 갯바위|144|366994|1294778|1~1.1|0|24|238|e3
거일리 남단 주변 갯바위|144|366970|1294732|0.4~1|0|24|256|e3
거일리 남단 주변 백사장|144|366954|1294695|0.4~1|2|24|257|e3
후포항 동쪽 갓바위|145|366796|1294661|1~1.9|0|24|238|e3
금음리 주변 갯바위1|146|366580|1294309|1~1.2|14|24|238|e3
금음리 주변 갯바위2|146|366545|1294303|1~1.2|14|24|258|e3
금음리 주변 갯바위3|146|366521|1294293|1.2~1.8|14|24|238|e3
금음리 주변 갯바위4|146|366470|1294260|1.2~1.8|14|24|238|e3
금음 4리 주변 갯바위|146|366419|1294223|1.7~1.8|0|24|238|e3
고래불 해수욕장 백사장|147|365980|1294114|0.3~0.4|2|24|259|e3
대진항 북쪽 도해단 갯바위|148|365604|1294323|1.1~1.6|0|24|238|e3
대진항 남단 갯바위1|148|365551|1294372|0.9~1|0|24|239|e3
대진항 남단 갯바위2|148|365536|1294385|0.9~1|0|24|239|e3
오호항주변 갯바위|149|383278|1285304|0.4~0.6|0|24|254|e7
문암2리항 갯바위|150|382969|1285499|0.2~0.5|0|24|254|e7
아야진 방파제 갯바위|151|382746|1285570|0.2~0.6|0|24|260|e7
아야진항 북측 갯바위|151|382701|1285581|0.2~0.6|0|24|260|e7
청간해변 갯바위|152|382664|1285586|0.2~0.3|0|24|260|e7
봉포해변 갯바위|153|382528|1285686|0.1~1.7|0|24|261|e7
낙산방파제 갯바위|154|381241|1286329|0.8~1.8|0|24|262|e6
남애항 북측 갯바위1|155|379469|1287862|0.4~0.6|0|24|263|e6
남애항 북측 갯바위2|155|379449|1287886|0.2~0.6|0|24|263|e6
남애항 남측 갯바위|155|379398|1287891|0.1~0.6|0|24|263|e6
사천진 바위|156|378411|1288776|0.1~0.7|0|24|264|
어달리항 남측 갯바위|157|375602|1291206|0.1~1|0|24|264|e5
어달리항 북측 방조제|157|375529|1291196|0.1~0.4|0|24|264|e5
동해기도원 갯바위|158|375284|1291223|0.1~0.8|0|24|265|e5
후진항 북측 갯바위|159|374642|1291770|0.1~1.4|0|24|266|
덕봉산 주변 갯바위|160|373886|1292391|0.1~0.2|0|24|266|
대진항 내항|148|373471|1292611|0.1~2|0|24|260|e4
초곡항 서측 갯바위|161|373094|1292910|0.1~1.7|0|24|260|e4
장호항 갯바위|162|372894|1293179|1.2~1.7|0|24|267|e4
갈남항 서측 갯바위|163|372816|1293234|0.1~1.4|0|24|268|e4
노곡항 남측 갯바위|164|371996|1293439|0.1~0.3|0|24|269|e4
나곡해수욕장 남측 갯바위|165|371255|1293725|0.1~1.8|0|24|270|e4
석호해변 갯바위|166|371102|1293745|0.4~0.5|14|24|270|e4
부구해수욕장 북측 갯바위|167|371058|1293775|0.1~0.4|0|24|270|e4
후정해수욕장 갯바위|168|370700|1294175|0.1~1.7|14|24|270|e4
봉수항 북측 갯바위|169|370655|1294244|0.1~1.4|0|24|270|e4
봉수항 남측 갯바위|169|370623|1294275|0.1~1.4|0|24|270|e4
죽변항에서봉평해수욕장까지백사장|170|370512|1294146|0.1~1.7|2|24|271|e4
양정항 북쪽갯바위1|171|370215|1294109|1.4~1.9|0|24|254|e4
양정항 북쪽갯바위2|171|370165|1294131|0.3~1.4|0|24|254|e4
양정항에서 대나리항까지 해안도로|171|370114|1294160|0.1~1.7|0|24|254|e4
울진항에서 공세항 해안도로|172|369881|1294140|0.1~1.4|0|24|254|
남대천하구|173|369782|1294086|1~1.5|2|24|254|
산포리갯바위|174|369504|1294193|0.1~1.7|0|24|254|
산포리 백사장 갯바위|174|369435|1294204|1.1~1.7|14|24|254|
산포리촛대바위|174|369394|1294209|1.1~1.7|0|24|254|
진복리백사장갯바위|175|369273|1294181|1.1~1.2|14|24|254|
진복방파제 남측 갯바위|176|369145|1294157|0.9~1.1|0|24|254|
오산2리 마을회관 갯바위|177|368966|1294204|0.1~0.9|0|24|254|
덕신휴게소 부근 백사장|178|368795|1294188|0.1~0.9|14|24|254|e4`;
})(typeof window !== 'undefined' ? window : globalThis);
