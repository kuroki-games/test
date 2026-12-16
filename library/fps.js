// fps.js
let fps = 0;		// fps値
let frame = 0;		// fps値のフレーム
let fpsStartTime;	// fps計測開始
let fpsEndTime;		// fps計測終了

// fps初期化
function fpsInitialize()
{
	// 計測スタート
	fpsStartTime = new Date().getTime();
}

// fps更新
function fpsUpdate()
{
	frame++;
	// 計測
	fpsEndTime = new Date().getTime();
	if (fpsEndTime - fpsStartTime >= 1000)
	{
		fps = frame;
		frame = 0;
		fpsStartTime = new Date().getTime();
	}
}

// fps描画
function fpsRender()
{
	textRender('fps' + fps, screenSizeW - 72, 24);
}