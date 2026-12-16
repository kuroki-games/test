// time.js
let gameStartTime;      // ゲーム開始時間
let gameCurrentTime;    // ゲーム現在時間

function timeInitialize()
{
	gameStartTime = 0;
	gameCurrentTime = 0;
}

// 時間更新
function timeUpdate()
{
	// 経過時間取得
	gameCurrentTime= Date.now() - gameStartTime;
}

// 時間描画
function timeRender(x,y)
{
	// 時間描画
	//m(分) = 135200 / 60000ミリ秒で割った数の商　-> 2分
	let m = Math.floor(gameCurrentTime / 60000)
	//s(秒) = 135200 % 60000ミリ秒で / 1000 (ミリ秒なので1000で割ってやる) -> 15秒
	let s = Math.floor(gameCurrentTime % 60000 / 1000);
	//ms(ミリ秒) = 135200ミリ秒を % 1000ミリ秒で割った数の余り
	let ms = gameCurrentTime % 1000;

	//HTML 上で表示の際の桁数を固定する　例）3 => 03　、 12 -> 012
	//javascriptでは文字列数列を連結すると文字列になる
	m = ('0' + m).slice(-2); 
	s = ('0' + s).slice(-2);
	ms = ('00' + ms).slice(-3,-1);	// 00

    // 時間描画
	let n1 = Math.floor(s / 1) % 10;    //1桁目
	let n2 = Math.floor(s / 10) % 10;   //2桁目

	// スコアを変える場所
	spriteRenderPos(getNumber(n1),656,0);
	spriteRenderPos(getNumber(n2),592,0);
}

// 時間セット
function timeSet()
{
    gameStartTime = Date.now();
}