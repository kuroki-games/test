// hit.js
// 矩形当たり判定
function rectAngleHit(x1, y1, w1, h1, x2, y2, w2, h2)
{
    // 矩形同士の当たり判定
    let left1 = x1;
    let right1 = left1 + w1;
    let top1 = y1;
    let bottom1 = top1 + h1;

    let left2 = x2;
    let right2 = left2 + w2;
    let top2 = y2;
    let bottom2 = top2 + h2;

    return (left1 <= right2 &&
        right1 >= left2 &&
        top1 <= bottom2 &&
        bottom1 >= top2);
}

// 画像タッチ判定
function touchImage(img, x, y)
{
    if (inputTouch == 0) return;
    var w = img.width;
    var h = img.height;
    if (rectAngleHit(x * ratio, y * ratio, w * ratio, h * ratio, inputTouch.pageX, inputTouch.pageY, 32, 32)) return true;
    return false;
}
// 画面タッチ判定
function touchScreen(w, h)
{
    if (inputTouch == 0) return;
    if (rectAngleHit(0 * ratio, 0 * ratio, w * ratio, h * ratio, inputTouch.pageX, inputTouch.pageY, 32, 32)) return true;
    return false;
}