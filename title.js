let logo;
let startImage;
let pushSpaceKey;
function titleInitialize()
{
	logo = spriteCreate('assets/img/logo.png');
    pushSpaceKey = spriteCreate('assets/img/pushSpaceKey.png');
    startImage = spriteCreate('assets/img/start.png');
    if(navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        startImage = spriteCreate('assets/img/tap.png');
    }
}

function titleUpdate()
{
    blinkCount++;
    if(blinkCount > blinkCountMax)blinkCount = 0;

    if(navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        if (touchScreen(screenSizeW, screenSizeH) && inputIsTap)
        {
            timeSet();
            blinkCount = 0;
            sounds[ 'assets/sound/main.mp3' ].loop();
            scene = sceneGame;
        }
    }
    else
    {
        if(isKeyPush(keySpace))
        {
            timeSet();
            blinkCount = 0;
            sounds[ 'assets/sound/main.mp3' ].loop();
            scene = sceneGame;
        }
    }
}

function titleRender()
{
    spriteRenderPos(logo,screenSizeW/2-300,screenSizeH/2-100);
    if(blinkCount < 30)spriteRenderPos(startImage,screenSizeW/2-300,screenSizeH/2+100);
}