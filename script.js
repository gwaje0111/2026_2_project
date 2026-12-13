let level = 8;
let health = 185;

let levelText = document.querySelector("#level");
let increaseBtn = document.querySelector("#increase");
let decreaseBtn = document.querySelector("#decrease");
let MaxBtn = document.querySelector("#max_level");
let MinBtn = document.querySelector("#min_level");

let healthText = document.querySelector("#cookie_health");
let jellyText = document.querySelector("#jelly_score");

function updateCount(){
    levelText.textContent = "쿠키 레벨: " + level + " / 8";
    healthText.textContent = "♥ " + health;
}

function cookiehealth(){
    let cookie = document.querySelector("#choose_cookie");
    let cookieValue = cookie.value;

    if(cookieValue == "cookie01" || cookieValue == "cookie02"){
        if(level == 1){
            health = 165;
        } else if (level == 2){
            health = 168;
        } else if (level == 3){
            health = 171;
        } else if (level == 4){
            health = 174;
        } else if (level == 5){
            health = 177;
        } else if (level == 6){
            health = 180;
        } else if (level == 7){
            health = 183;
        } else if (level == 8){
            health = 185;
        }
    }
    else if(cookieValue == "cookie03" || cookieValue == "cookie04" || cookieValue == "cookie05"){
        if(level == 1){
            health = 140;
        } else if (level == 2){
            health = 144;
        } else if (level == 3){
            health = 148;
        } else if (level == 4){
            health = 152;
        } else if (level == 5){
            health = 156;
        } else if (level == 6 || level == 7 || level == 8){
            health = 160;
        }
    }
}

increaseBtn.addEventListener("click", function() {
    if(level >= 1 && level < 8){
        level++;
        cookiehealth();
        cookieJelly();
        updateCount();
    }
});

decreaseBtn.addEventListener("click", function() {
    if(level > 1 && level <= 8){
        level--;
        cookiehealth();
        cookieJelly();
        updateCount();
    }
});

MaxBtn.addEventListener("click", function() {
    level = 8;
    cookiehealth();
    cookieJelly();
    updateCount();
});

MinBtn.addEventListener("click", function() {
    level = 1;
    cookiehealth();
    cookieJelly();
    updateCount();
});

function cookieJelly(){
    let cookie = document.querySelector("#choose_cookie");
    let cookieValue = cookie.value;

    if(cookieValue == "cookie01"){
        jellyText.textContent = "고구마맛탕 젤리: " + (18000+2000*(level-1)) + "점";
    }

    else if(cookieValue == "cookie02"){
        jellyText.textContent = "매화 젤리: " + (23000+2000*(level-1)) + "점" + ", 매화 코인 젤리: 5000점";
    }
    
    else if(cookieValue == "cookie03"){
        jellyText.textContent = "카이막 젤리: " + (6499+100*(level-1)) + "점";
    }

    else if(cookieValue == "cookie04"){
        jellyText.textContent = "해골 젤리: " + 9177 + "점" + ", 장애물 통과 점수: " + (84445+2222*(level-1)) + "점";
    }

    else if(cookieValue == "cookie05"){
        jellyText.textContent = "동파육 젤리: " + 21000 + "점";
    }
}

function changeCookie(value){
    let cookieName = document.getElementById("cookie_name");
    let cookieHistory = document.getElementById("history");
    let cookieSkill_info = document.getElementById("info");
    let cookieSkill_power = document.getElementById("power");
    let mixCookie = document.getElementById("mix");
    let cookieBonus = document.getElementById("bonus");

    if(value == "cookie01"){
        cookieName.textContent = "L 고구마맛탕 쿠키";
        cookieName.style.color = "rgb(214, 40, 40)";
        cookieHistory.textContent = "쿠키들이 정성껏 공양 올린 금고구마에, 연꽃의 꿀을 더해 만든 고구마맛탕 쿠키. 쿠키들이 안락함과 달콤함에만 집착하지 않도록, 적절한 시련을 내려 스스로 깨달음에 이를 수 있게 이끄는 존재라고 한다. 특히 지금은 자신이 중대한 시련을 내린 금강법사맛 쿠키 일행을 예의주시하며, 그들의 깨달음의 여정을 조용히 지켜보고 있다. 아득히 먼 옛날부터 쿠키들의 기도를 듣고 구원의 손길을 내밀어, 절망하지 않도록 하고 있다. 어쩌면 지금 이 순간에도, 우리의 작은 목소리에 조용히 귀 기울이고 있을지도!"
        cookieSkill_info.innerHTML = "<p>일정 시간마다 하늘에서 고구마맛탕을 떨어트려 고구마맛탕 젤리를 생성한다. 고구마맛탕을 일정 횟수 떨어뜨리면 깨달음의 상태에 이르러 보살 곰젤리를 생성한다. 깨달음의 힘으로 보살곰젤리를 끌어온다.</p>";
        cookieSkill_power.innerHTML = "<p>보유효과: 에피소드7 '깨달음의 천축국'에서 일정한 확률로 미스터리 박스 생성(업그레이드 될수록 확률이 더 커짐)</p>"
        mixCookie.innerHTML = "<p>에피소드7 깨달음의 천축국: 고구마맛탕 쿠키 + 불꽃정령 쿠키 + 스포트라이트, 부스트: 체력감소 15% 느림</p>"
        cookieBonus.innerHTML = ""

        level = 8;
        health = 185;
        cookiehealth();
        cookieJelly();
        updateCount();

    }   
    
    else if(value == "cookie02"){
        cookieName.textContent = "L 매화단청 쿠키";
        cookieName.style.color = "rgb(214, 40, 40)";
        cookieHistory.textContent = "추위를 견디고 잎을 틔운 갓 위에, 눈 속에서 피어난 매화꽃을 갈아 무쳐 만든 갓김치로 빚어진 매화단청 쿠키. 매서운 바람과 고독을 이겨낸 재료들로 이루어졌기에, 강인하고 고결한 성정을 가졌다. 쿠키들이 살아갈 수 있는 터전을 일궈내기 위해, 매화단청 쿠키는 오색빛 기운을 모아 짙은 구름을 걷어내고, 하늘과 가장 가까운 봉우리에 천지를 잇는 거대한 매화 세계수를 심었다. 그러자 따뜻한 햇볕과 은은한 매화 향기가 척박한 땅을 채우기 시작했다. 고요하기만 했던 세상은 점차 쿠키들의 웃음소리가 가득 찼고, 매화단청 쿠키는 매화단청 용을 거느리며 쿠키들의 삶을 꾸준히 돌보았다. 지금은 전설로만 남았지만, 숨이 스며드는 숲에는 여전히 매화단청 쿠키를 숲의 산신, '갓김치'로 모시는 서낭당이 있다고.";
        cookieSkill_info.innerHTML = "<p>일정 시간 마다 매화 가지를 피우고 매화 젤리와 매화 코인을 생성한다. 게이지가 가득 차면, 매화단청 용을 소환하여 주변 젤리들을 매화 젤리와 매화 코인으로 변환시킨다. 큰 용을 발사할 때는 체력을 회복한다. (업그레이드 할수록 매화 젤리 점수가 증가한다.)</p>";
        cookieSkill_power.innerHTML = "<p>보유효과: 에피소드6 '황천의 매화궁'에서 일정한 확률로 미스터리 박스 생성(업그레이드 될수록 확률이 더 커짐)</p>"
        mixCookie.innerHTML = "<p>에피소드6 황천의 매화궁: 매화단청 쿠키 + 망개떡맛 쿠키 + 스포트라이트, 부스트: 체력감소 15% 느림</p>"
        cookieBonus.innerHTML = ""

        level = 8;
        health = 185;
        cookiehealth();
        cookieJelly();
        updateCount();
    }

    else if(value == "cookie03"){
        cookieName.innerHTML = "S 카이막맛 쿠키";
        cookieName.style.color = "rgb(255, 82, 203)";
        cookieHistory.textContent = "돌처럼 단단하고 바람처럼 날렵해, 세상에 두려울 것이 없다는 카이막맛 쿠키. 하늘조차 두려워하지 않는 안하무인한 성미로 소문났지만, 알고 보면 우유처럼 순수하고 깊은 본성을 가지고 있다. 주체하지 못한 힘 때문에 500년의 세월을 산속에 갇혀 지내던 중, 한 쿠키의 인도로 다시 세상 밖에 나와 수행의 길에 오를 수 있었다. 수행을 거듭하며 이제는 힘을 이롭게 다스리고, 점점 더 깊고 단단한 맛의 쿠키로 거듭나고 있다고.";
        cookieSkill_info.innerHTML = "<p>광속질주 상태에서 금꿀봉을 휘둘러 질주한다.(광속질주 동안 1회만 발동) 게이지가 가득차면 우유 구름을 타고 분신들을 소환해 장애물들 파괴하고 카이막 젤리를 생성한다.</p>";
        cookieSkill_power.innerHTML = "<p>보유효과: 카이막맛 쿠키, 금강법사맛 쿠키, 연근요괴맛 쿠키, 동파육맛 쿠키를 함께 보유하고 있는 경우 경험치 파티 발동</p>"
        mixCookie.innerHTML = "<p>에피소드2 원시림: 카이막맛 쿠키 + 복숭아맛 쿠키 + 꿀 호리병, 부스트: 기본속도 17% 증가</p>"
        cookieBonus.innerHTML = "<p>[조합 보너스] 꿀 호리병: 장애물 파괴점수 55000점 추가 + 체력감소 12% 느림"

        level = 8;
        health = 160;
        cookiehealth();
        cookieJelly();
        updateCount();
    }

    else if(value == "cookie04"){
        cookieName.textContent = "S 연근요괴맛 쿠키"; 
        cookieName.style.color = "rgb(255, 82, 203)";
        cookieHistory.textContent = "사막 위 작은 호수에서 유유자적한 시간을 보내던 연근요괴맛 쿠키. 영리한 머리로 요리조리 잔꾀를 부려, 길을 잃고 헤매는 쿠키들에게 짓궂은 장난을 치는 것이 유일한 낙이었다고. 다른 쿠키들과 다르게, 자신의 함정에 빠지지 않은 금강법사맛 쿠키 일행에 큰 흥미를 느껴 마음대로 수행의 여정에 합류했다. 속내를 좀처럼 드러내지 않지만, 개성 넘치면서도 강한 실력을 지닌 금강법사맛 쿠키 일행의 일원이라는 것에 상당히 만족 중인듯 하다.";
        cookieSkill_info.innerHTML = "<p>일정 시간마다 월아산을 휘둘러 장애물을 통과 상태로 만들고 해골 연근 젤리를 생성한다. 월아산을 일정 횟수 휘두르면 연꽃 요괴 모습으로 변신해 빠른 속도로 장애물을 통과한다.</p>";
        cookieSkill_power.innerHTML = "<p>보유효과: 카이막맛 쿠키, 금강법사맛 쿠키, 연근요괴맛 쿠키, 동파육맛 쿠키를 함께 보유하고 있는 경우 경험치 파티 발동</p>"
        mixCookie.innerHTML = "<p>에피소드2 원시림: 연근요괴맛 쿠키 + 가래떡맛 쿠키 + 연밥 유모, 부스트: 체력감소 15% 느림</p>"
        cookieBonus.innerHTML = "<p>[조합 보너스] 연밥 유모: 장애물 통과점수 71500점 추가 + 체력감소 12% 느림"

        level = 8;
        health = 160;
        cookiehealth();
        cookieJelly();
        updateCount();
    }

    else if(value == "cookie05"){
        cookieName.textContent = "S 동파육맛 쿠키"; 
        cookieName.style.color = "rgb(255, 82, 203)";
        cookieHistory.textContent = "밭 가는 실력이라면 마을 으뜸! 농사로 다져진 튼튼한 팔다리를 가진 동파육맛 쿠키. 마을의 모든 농사일을 도맡아도 끄덕없는 듬직함이 소문나, 금강법사맛 쿠키 일행에 영입 되었다고. 문제에 직면하면 일단 돌진하고 보는 화끈한 성정에, 아무리 힘든 일을 겪어도 맛있는 식사 한 상이면 툴툴 털고 일어나는 호탕함이 매력이라고.";
        cookieSkill_info.innerHTML = "<p>일정 시간마다 땅을 내려찍어 동파육 젤리를 수확한다. 동파육 젤리를 일정 횟수만큼 수확하면, 동파육 쇠스랑을 휘둘러 주변 젤리들과 장애물을 끌어당기고, 끌어당긴 젤리들로 추가 점수를 획득한다. 마지막에는 동파육 쇠스랑을 던져 앞에 있는 젤리들을 끌어온다. (체력이 낮을수록 빠르게 변신한다.)</p>";
        cookieSkill_power.innerHTML = "<p>보유효과: 카이막맛 쿠키, 금강법사맛 쿠키, 연근요괴맛 쿠키, 동파육맛 쿠키를 함께 보유하고 있는 경우 경험치 파티 발동</p>"
        mixCookie.innerHTML = "<p>에피소드3 용의 협곡: 동파육맛 쿠키 + 매화단청 쿠키 + 청경채 방석, 부스트: 체력감소 15% 느림</p><p>에피소드7 깨달음의 천축국: 동파육맛 쿠키 + 불새맛 쿠키 + 청경채 방석, 부스트: 추가 점수 15%</p>"
        cookieBonus.innerHTML = "<p>[조합 보너스] 청경채 방석: 휩쓸기 젤리 점수 추가 + 체력 70으로 부활"

        level = 8;
        health = 160;
        cookiehealth();
        cookieJelly();
        updateCount();
    }
    
}
