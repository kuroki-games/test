// result.js

function resultUpdate()
{
    blinkCount++;
    if(blinkCount > blinkCountMax)blinkCount = 0;
    if(navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        if (touchScreen(screenSizeW, screenSizeH) && inputIsTap)
        {
            sounds[ 'assets/sound/main.mp3' ].stop();
            coinManagerReset();
            gameCurrentTime = 0;
            blinkCount = 0;
            score = 0;
            coinCount = 0;
            level = 1;
            bg = bg1;
            playerX = 330; 
            playerY = 1100;
            isGameOver = false;
            scene = sceneTitle;
        }
    }
    else
    {
        if(isKeyPush(keySpace))
        {
            sounds[ 'assets/sound/main.mp3' ].stop();
            coinManagerReset();
            gameCurrentTime = 0;
            blinkCount = 0;
            score = 0;
            coinCount = 0;
            level = 1;
            bg = bg1;
            playerX = 330; 
            playerY = 1100;
            isGameOver = false;
            scene = sceneTitle;
        }
    }
}

// リザルト描画
function resultRender()
{
    spriteRenderPos(scoreImg,screenSizeW/2-175,screenSizeH/2-300);

    resultScoreRender(score);
    if(score >= scoreRankS)
    {
        spriteRenderPos(scoreRankSImage,screenSizeW/2-346/2,screenSizeH/2-100);
    }
    else if(score >= scoreRankA)
    {
        spriteRenderPos(scoreRankAImage,screenSizeW/2-346/2,screenSizeH/2-100);
    }
    else if(score >= scoreRankB)
    {
        spriteRenderPos(scoreRankBImage,screenSizeW/2-346/2,screenSizeH/2-100);
    }
    else if(score >= scoreRankC)
    {
        spriteRenderPos(scoreRankCImage,screenSizeW/2-346/2,screenSizeH/2-100);
    }
    else if(score >= scoreRankD)
    {
        spriteRenderPos(scoreRankDImage,screenSizeW/2-346/2,screenSizeH/2-100);
    }
    else    // スコアE
    {
        spriteRenderPos(scoreRankEImage,screenSizeW/2-346/2,screenSizeH/2-150);
    }
    if(blinkCount < 30)spriteRenderPos(pushSpaceKey,screenSizeW/2-300,screenSizeH/2+100);
}

// リザルトスコア
function resultScoreRender(s)
{
    // スコア最大上限
    if(s >= 9999) s = 9999;

	let n1 = Math.floor(s / 1) % 10;    //1桁目
	let n2 = Math.floor(s / 10) % 10;   //2桁目
	let n3 = Math.floor(s / 100) % 10;  //3桁目
	let n4 = Math.floor(s / 1000) % 10; //4桁目

    // 数字をずらす変数
    let shift = 0;
    let isN2 = true;
    let isN3 = true;
    let isN4 = true;
    // 先頭が0の場合ずらす
    if(n4 == 0&&n3 == 0&&n2 == 0)
    {
        shift = 192;
        isN4  =false;
        isN3  =false;
        isN2  =false;
    }
    else if(n4 == 0&&n3 == 0)
    {
        shift = 128;
        isN4 = false;
        isN3 = false;
    }
    else if(n4 == 0)
    {
        isN4 = false;
        shift = 64;
    }
    
    spriteRenderPos(getNumber(n1),screenSizeW/2+192-shift,screenSizeH/2-300);
    if(isN2)spriteRenderPos(getNumber(n2),screenSizeW/2+128-shift,screenSizeH/2-300);
    if(isN3)spriteRenderPos(getNumber(n3),screenSizeW/2+64-shift,screenSizeH/2-300);
    if(isN4)spriteRenderPos(getNumber(n4),screenSizeW/2-shift,screenSizeH/2-300);
}