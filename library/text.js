// text.js
// テキスト描画
function textRender(text, x, y, size, color)
{
    const ctx = canvas.getContext('2d');
    //文字の設定
    const font = "游ゴシック体, 'Yu Gothic', YuGothic, sans-serif";
    const fontSize = size || 24;
    ctx.font = `normal ${fontSize}px ${font}`;
    ctx.fillStyle = color || '#fff';
    ctx.fillText(text, x, y);
}