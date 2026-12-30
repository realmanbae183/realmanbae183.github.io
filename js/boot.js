/* 첫 화면이 그려지기 전에 보기 방식을 정한다 */
{const r=document.documentElement;r.classList.add('js');try{if(sessionStorage.view==='plain'||location.hash==='#simple')r.dataset.view='plain'}catch{}}
