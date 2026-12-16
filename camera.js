// camera.js
// カメラ
let cameraImage;    // カメラ画像
let cameraX;        // カメラX位置
let cameraY;        // カメラY位置
let cameraTarget;   // カメラターゲット
let isCameraTarget; // カメラターゲット判定

// カメラ初期化
function cameraInitialize(x, y)
{
    // カメラ
    cameraImage = spriteCreate('assets/img/target.png');

    cameraX = x;
    cameraY = y;
}

// カメラ更新
function cameraUpdate()
{
    // 移動制限
    // 背景画像によって範囲の調整
    if (cameraX < 0 + canvas.width / 2)
    {
        cameraX = 0 + canvas.width / 2;
    }
    else if (cameraX > 1120 - canvas.width / 2)
    {
        cameraX = 1120 - canvas.width / 2;
    }
}

// カメラ描画
function cameraRender()
{
    spriteRenderPos(cameraImage, cameraX, cameraY);
}

// スクリーン座標変換X
function positionWorldToScreenX(x)
{
    // カメラ座標からスクリーン座標の原点に変換する
    let screenOriginX = getCameraX() - canvas.width / 2;
    // ワールド座標からスクリーン座標に変換する
    let screenX = x - screenOriginX;
    return screenX;
}

// スクリーン座標変換Y
function positionWorldToScreenY(y)
{
    let screenOriginY = getCameraY() - canvas.height / 2;
    let screenY = y - screenOriginY;
    return screenY;
}

function getCameraX()
{
    return cameraX;
}

function getCameraY()
{
    return cameraY;
}