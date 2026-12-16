// sprite.js

// スプライト初期化
function spriteCreate(path)
{
    let image = new Image();
    image.src = path;
    return image;
}
// スプライトサイズ変更
function setSpriteSize(image,x,y)
{
    // 画像がなければ何もしない
    if(image == null)return;
    image.width = x;
    image.height = y;
}
// スプライト描画
function spriteRenderPos(image,x,y)
{
    // 画像がなければ何もしない
    if(image == null)return;
    const ctx = canvas.getContext( '2d' );
    x = positionWorldToScreenX(x);
	y = positionWorldToScreenY(y);
    ctx.drawImage(image,x,y,image.width,image.height);   
}
// スプライト描画 UI用
function spriteRenderPosUi(image,x,y)
{
    // 画像がなければ何もしない
    if(image == null)return;
    const ctx = canvas.getContext( '2d' );
    ctx.drawImage(image,x,y,image.width,image.height);
}

// スプライトマトリックス描画
function spriteMatrixRender(image,x,y,imageWidth,imageHeight,width,height,anim)
{
    // 画像がなければ何もしない
    if(image == null)return;
    const ctx = canvas.getContext( '2d' );
    x = positionWorldToScreenX(x);
	y = positionWorldToScreenY(y);
    // X方向の何番目の画像か
    const animX = anim % (image.width / imageWidth );
    // Y方向の何番目の画像か
    const animY = ~~( anim / ( image.width / imageWidth ) );
    ctx.drawImage(image,                // 画像
    imageWidth*animX, imageHeight*animY, imageWidth, imageHeight,     // 元イメージ情報
    x, y,                               // 座標
    width, height);                     // サイズ
}
// スプライトマトリックス描画 UI用
function spriteMatrixRenderUi(image,x,y,imageWidth,imageHeight,width,height,anim)
{
    // 画像がなければ何もしない
    if(image == null)return;
    const ctx = canvas.getContext( '2d' );
    // X方向の何番目の画像か
    const animX = anim % (image.width / imageWidth );
    // Y方向の何番目の画像か
    const animY = ~~( anim / ( image.width / imageWidth ) );
    ctx.drawImage(image,                // 画像
    imageWidth*animX, imageHeight*animY, imageWidth, imageHeight,     // 元イメージ情報
    x, y,                               // 座標
    width, height);                     // サイズ
}
// スプライト回転描画
function spriteRotateRender(image,x,y,rotate)
{
    // 画像がなければ何もしない
    if(image == null)return;
    //画家さん（コンテキスト）を呼ぶ
	const ctx = canvas.getContext( '2d' );
    x = positionWorldToScreenX(x);
	y = positionWorldToScreenY(y);
    //スプライトを回転させるときの中心位置を変更するための、canvasの原点の移動量
    const translateX = x + image.width /2;
    const translateY = y + image.height /2;
    ctx.save();
    ctx.translate(translateX,translateY);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.translate( -1*translateX, -1*translateY );
    ctx.drawImage(image,x,y,image.width,image.height);
    ctx.restore();
}
// スプライト回転描画 UI用
function spriteRotateRenderUi(image,x,y,rotate)
{
    // 画像がなければ何もしない
    if(image == null)return;
    //画家さん（コンテキスト）を呼ぶ
	const ctx = canvas.getContext( '2d' );
    //スプライトを回転させるときの中心位置を変更するための、canvasの原点の移動量
    const translateX = x + image.width /2;
    const translateY = y + image.height /2;
    ctx.save();
    ctx.translate(translateX,translateY);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.translate( -1*translateX, -1*translateY );
    ctx.drawImage(image,x,y,image.width,image.height);
    ctx.restore();
}